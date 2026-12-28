/**
 * Copyright 2025 LY Corporation
 *
 * LY Corporation licenses this file to you under the Apache License,
 * version 2.0 (the "License"); you may not use this file except in compliance
 * with the License. You may obtain a copy of the License at:
 *
 *   https://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS, WITHOUT
 * WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied. See the
 * License for the specific language governing permissions and limitations
 * under the License.
 */
import type { Server } from 'net';
import type { INestApplication } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type { TestingModule } from '@nestjs/testing';
import { Test } from '@nestjs/testing';
import { getDataSourceToken, getRepositoryToken } from '@nestjs/typeorm';
import type { Client } from '@opensearch-project/opensearch';
import { DateTime } from 'luxon';
import request from 'supertest';
import type { DataSource, Repository } from 'typeorm';
import { initializeTransactionalContext } from 'typeorm-transactional';

import { AppModule } from '@/app.module';
import {
  FieldFormatEnum,
  FieldPropertyEnum,
  FieldStatusEnum,
  QueryV2ConditionsEnum,
} from '@/common/enums';
import { OpensearchRepository } from '@/common/repositories';
import { AuthService } from '@/domains/admin/auth/auth.service';
import { ChannelEntity } from '@/domains/admin/channel/channel/channel.entity';
import { ChannelService } from '@/domains/admin/channel/channel/channel.service';
import { FieldEntity } from '@/domains/admin/channel/field/field.entity';
import type { CreateFeedbackDto } from '@/domains/admin/feedback/dtos';
import type { FindFeedbacksByChannelIdRequestDtoV2 } from '@/domains/admin/feedback/dtos/requests/find-feedbacks-by-channel-id-request-v2.dto';
import type { FindFeedbacksByChannelIdResponseDto } from '@/domains/admin/feedback/dtos/responses';
import { FeedbackService } from '@/domains/admin/feedback/feedback.service';
import { ProjectEntity } from '@/domains/admin/project/project/project.entity';
import { ProjectService } from '@/domains/admin/project/project/project.service';
import { TenantEntity } from '@/domains/admin/tenant/tenant.entity';
import { TenantService } from '@/domains/admin/tenant/tenant.service';
import { createFieldDto, getRandomValue } from '@/test-utils/fixtures';
import {
  clearAllEntities,
  clearEntities,
  createChannel,
  createProject,
  createTenant,
  signInTestUser,
} from '@/test-utils/util-functions';

describe('FeedbackController (integration)', () => {
  let app: INestApplication;

  let dataSource: DataSource;
  let authService: AuthService;

  let tenantService: TenantService;
  let projectService: ProjectService;
  let channelService: ChannelService;
  let feedbackService: FeedbackService;
  let configService: ConfigService;

  let tenantRepo: Repository<TenantEntity>;
  let projectRepo: Repository<ProjectEntity>;
  let channelRepo: Repository<ChannelEntity>;
  let fieldRepo: Repository<FieldEntity>;
  let osService: Client;
  let opensearchRepository: OpensearchRepository;

  let project: ProjectEntity;
  let channel: ChannelEntity;
  let fields: FieldEntity[];

  let accessToken: string;

  beforeAll(async () => {
    initializeTransactionalContext();
    const module: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = module.createNestApplication();
    await app.init();

    dataSource = module.get(getDataSourceToken());

    authService = module.get(AuthService);

    tenantService = module.get(TenantService);
    projectService = module.get(ProjectService);
    channelService = module.get(ChannelService);
    feedbackService = module.get(FeedbackService);
    configService = module.get(ConfigService);

    tenantRepo = module.get(getRepositoryToken(TenantEntity));
    projectRepo = module.get(getRepositoryToken(ProjectEntity));
    channelRepo = module.get(getRepositoryToken(ChannelEntity));
    fieldRepo = module.get(getRepositoryToken(FieldEntity));
    osService = module.get<Client>('OPENSEARCH_CLIENT');
    opensearchRepository = module.get(OpensearchRepository);

    await clearAllEntities(module);
    if (configService.get('opensearch.use')) {
      await opensearchRepository.deleteAllIndexes();
    }

    await createTenant(tenantService);
    project = await createProject(projectService);
    const { id: channelId } = await createChannel(channelService, project);

    channel = await channelService.findById({ channelId });

    fields = await fieldRepo.find({
      where: { channel: { id: channel.id } },
      relations: { options: true },
    });

    const { jwt } = await signInTestUser(dataSource, authService);
    accessToken = jwt.accessToken;
  });

  describe('/admin/projects/:projectId/channels/:channelId/feedbacks (POST)', () => {
    it('should create random feedbacks', async () => {
      const dto: Record<string, string | number | string[] | number[]> = {};
      fields
        .filter(
          ({ key }) =>
            key !== 'id' &&
            key !== 'issues' &&
            key !== 'createdAt' &&
            key !== 'updatedAt',
        )
        .forEach(({ key, format, options }) => {
          dto[key] = getRandomValue(format, options);
        });

      return request(app.getHttpServer() as Server)
        .post(`/admin/projects/${project.id}/channels/${channel.id}/feedbacks`)
        .set('x-api-key', `${process.env.MASTER_API_KEY}`)
        .send(dto)
        .expect(201)
        .then(
          async ({
            body,
          }: {
            body: Record<string, any> & { issueNames?: string[] };
          }) => {
            expect(body.id).toBeDefined();
            if (configService.get('opensearch.use')) {
              const esResult = await osService.get({
                id: body.id as string,
                index: channel.id.toString(),
              });

              ['id', 'createdAt', 'updatedAt'].forEach(
                (field) => delete esResult.body._source?.[field],
              );
              expect(dto).toMatchObject(esResult.body._source ?? {});
            } else {
              const feedback = await feedbackService.findById({
                channelId: channel.id,
                feedbackId: body.id as number,
              });

              ['id', 'createdAt', 'updatedAt', 'issues'].forEach(
                (field) => delete feedback[field],
              );
              expect(dto).toMatchObject(feedback);
            }
          },
        );
    });
  });

  describe('/admin/projects/:projectId/channels/:channelId/feedbacks/search (POST)', () => {
    it('should return all searched feedbacks', async () => {
      const dto: CreateFeedbackDto = {
        channelId: channel.id,
        data: {},
      };
      let availableFieldKey = '';
      fields
        .filter(
          ({ key }) =>
            key !== 'id' &&
            key !== 'issues' &&
            key !== 'createdAt' &&
            key !== 'updatedAt',
        )
        .forEach(({ key, format, options }) => {
          dto.data[key] = getRandomValue(format, options);
          availableFieldKey = key;
        });

      dto.data[availableFieldKey] = 'test';

      await feedbackService.create(dto);

      const keywordField = fields.find(
        ({ format }) => format === FieldFormatEnum.keyword,
      );
      if (!keywordField) return;

      const findFeedbackDto: FindFeedbacksByChannelIdRequestDtoV2 = {
        queries: [
          {
            key: availableFieldKey,
            value: 'test',
            condition: QueryV2ConditionsEnum.IS,
          },
        ],
        operator: 'AND',
        limit: 10,
        page: 1,
      };

      return request(app.getHttpServer() as Server)
        .post(
          `/admin/projects/${project.id}/channels/${channel.id}/feedbacks/search`,
        )
        .set('Authorization', `Bearer ${accessToken}`)
        .send(findFeedbackDto)
        .expect(201)
        .then(({ body }: { body: FindFeedbacksByChannelIdResponseDto }) => {
          expect(body.meta.itemCount).toEqual(1);
        });
    });
  });

  describe('searching with range and multiple filters', () => {
    const FEBRUARY = {
      gte: '2026-02-01T00:00:00.000Z',
      lt: '2026-03-01T00:00:00.000Z',
    };
    const LONG_AGO = {
      gte: '2020-01-01T00:00:00.000Z',
      lt: '2020-02-01T00:00:00.000Z',
    };
    const aroundNow = () => ({
      gte: DateTime.utc().minus({ days: 1 }).toISO(),
      lt: DateTime.utc().plus({ days: 1 }).toISO(),
    });

    let searchChannelId: number;

    const toNames = ({ body }: { body: FindFeedbacksByChannelIdResponseDto }) =>
      body.items.map((item) => (item as Record<string, unknown>).name).sort();

    const searchV1 = async (query: Record<string, unknown>) =>
      toNames(
        await request(app.getHttpServer() as Server)
          .post(
            `/projects/${project.id}/channels/${searchChannelId}/feedbacks/search`,
          )
          .set('x-api-key', `${process.env.MASTER_API_KEY}`)
          .send({ query, limit: 10, page: 1 })
          .expect(201),
      );

    const searchV2 = async (
      operator: 'AND' | 'OR',
      queries: { key: string; value: unknown; condition: string }[],
    ) =>
      toNames(
        await request(app.getHttpServer() as Server)
          .post(
            `/admin/projects/${project.id}/channels/${searchChannelId}/feedbacks/search`,
          )
          .set('Authorization', `Bearer ${accessToken}`)
          .send({ queries, operator, limit: 10, page: 1 })
          .expect(201),
      );

    const { IS, BETWEEN } = QueryV2ConditionsEnum;

    beforeAll(async () => {
      const toField = (
        key: string,
        format: FieldFormatEnum,
        optionKeys?: string[],
      ) =>
        createFieldDto({
          key,
          name: key,
          format,
          property: FieldPropertyEnum.EDITABLE,
          status: FieldStatusEnum.ACTIVE,
          options: optionKeys?.map((option) => ({ key: option, name: option })),
        });

      const { id } = await channelService.create({
        projectId: project.id,
        name: 'search-filters',
        description: '',
        feedbackSearchMaxDays: 1000,
        fields: [
          toField('name', FieldFormatEnum.keyword),
          toField('grade', FieldFormatEnum.keyword),
          toField('orderedAt', FieldFormatEnum.date),
          toField('paidAt', FieldFormatEnum.date),
          toField('color', FieldFormatEnum.select, ['red', 'blue']),
          toField('size', FieldFormatEnum.select, ['small', 'large']),
        ],
        imageConfig: null,
      });
      searchChannelId = id;

      const feedbacks = [
        ['january', '01', '02', 'red', 'small', 'gold'],
        ['february', '02', '02', 'red', 'large', 'gold'],
        ['march', '03', '04', 'blue', 'large', 'silver'],
      ];
      for (const [name, ordered, paid, color, size, grade] of feedbacks) {
        await feedbackService.create({
          channelId: searchChannelId,
          data: {
            name,
            grade,
            orderedAt: `2026-${ordered}-10T00:00:00.000Z`,
            paidAt: `2026-${paid}-20T00:00:00.000Z`,
            color,
            size,
          },
        });
      }
    });

    it('should filter by a date field', async () => {
      await expect(
        searchV2('AND', [
          { key: 'orderedAt', value: FEBRUARY, condition: BETWEEN },
        ]),
      ).resolves.toEqual(['february']);
    });

    it('should filter by updatedAt', async () => {
      await expect(
        searchV2('AND', [
          { key: 'updatedAt', value: aroundNow(), condition: BETWEEN },
        ]),
      ).resolves.toEqual(['february', 'january', 'march']);
      await expect(
        searchV2('AND', [
          { key: 'updatedAt', value: LONG_AGO, condition: BETWEEN },
        ]),
      ).resolves.toEqual([]);
    });

    it('should treat a date range as one condition when combined with OR', async () => {
      await expect(
        searchV2('OR', [
          { key: 'orderedAt', value: FEBRUARY, condition: BETWEEN },
          { key: 'name', value: 'march', condition: IS },
        ]),
      ).resolves.toEqual(['february', 'march']);
      await expect(
        searchV2('OR', [
          { key: 'updatedAt', value: LONG_AGO, condition: BETWEEN },
          { key: 'name', value: 'march', condition: IS },
        ]),
      ).resolves.toEqual(['march']);
    });

    it('should apply every select filter', async () => {
      await expect(
        searchV2('AND', [
          { key: 'color', value: 'red', condition: IS },
          { key: 'size', value: 'large', condition: IS },
        ]),
      ).resolves.toEqual(['february']);
    });

    it('should apply every filter in the v1 search', async () => {
      await expect(
        searchV1({ orderedAt: FEBRUARY, paidAt: FEBRUARY }),
      ).resolves.toEqual(['february']);
      await expect(
        searchV1({ createdAt: LONG_AGO, updatedAt: aroundNow() }),
      ).resolves.toEqual([]);
      await expect(searchV1({ color: 'red', size: 'large' })).resolves.toEqual([
        'february',
      ]);
      await expect(
        searchV1({ name: 'march', grade: 'silver' }),
      ).resolves.toEqual(['march']);
    });
  });

  describe('/admin/projects/:projectId/channels/:channelId/feedbacks/:feedbackId (PUT)', () => {
    it('should update a feedback', async () => {
      const dto: CreateFeedbackDto = {
        channelId: channel.id,
        data: {},
      };
      let availableFieldKey = '';
      fields
        .filter(
          ({ key }) =>
            key !== 'id' &&
            key !== 'issues' &&
            key !== 'createdAt' &&
            key !== 'updatedAt',
        )
        .forEach(({ key, format, options }) => {
          dto.data[key] = getRandomValue(format, options);
          availableFieldKey = key;
        });

      const feedback = await feedbackService.create(dto);

      return request(app.getHttpServer() as Server)
        .put(
          `/admin/projects/${project.id}/channels/${channel.id}/feedbacks/${feedback.id}`,
        )
        .set('Authorization', `Bearer ${accessToken}`)
        .send({
          [availableFieldKey]: 'test',
        })
        .expect(200)
        .then(async () => {
          if (configService.get('opensearch.use')) {
            const esResult = await osService.get({
              id: feedback.id.toString(),
              index: channel.id.toString(),
            });

            ['id', 'createdAt', 'updatedAt'].forEach(
              (field) => delete esResult.body._source?.[field],
            );

            dto.data[availableFieldKey] = 'test';
            expect(dto.data).toMatchObject(esResult.body._source ?? {});
          } else {
            const updatedFeedback = await feedbackService.findById({
              channelId: channel.id,
              feedbackId: feedback.id,
            });

            ['id', 'createdAt', 'updatedAt', 'issues'].forEach(
              (field) => delete updatedFeedback[field],
            );

            dto.data[availableFieldKey] = 'test';
            expect(dto.data).toMatchObject(updatedFeedback);
          }
        });
    });

    it('should update a feedback with special character', async () => {
      const dto: CreateFeedbackDto = {
        channelId: channel.id,
        data: {},
      };
      let availableFieldKey = '';
      fields
        .filter(
          ({ key }) =>
            key !== 'id' &&
            key !== 'issues' &&
            key !== 'createdAt' &&
            key !== 'updatedAt',
        )
        .forEach(({ key, format, options }) => {
          dto.data[key] = getRandomValue(format, options);
          availableFieldKey = key;
        });

      const feedback = await feedbackService.create(dto);

      return request(app.getHttpServer() as Server)
        .put(
          `/admin/projects/${project.id}/channels/${channel.id}/feedbacks/${feedback.id}`,
        )
        .set('Authorization', `Bearer ${accessToken}`)
        .send({
          [availableFieldKey]: '?',
        })
        .expect(200)
        .then(async () => {
          if (configService.get('opensearch.use')) {
            const esResult = await osService.get({
              id: feedback.id.toString(),
              index: channel.id.toString(),
            });

            ['id', 'createdAt', 'updatedAt'].forEach(
              (field) => delete esResult.body._source?.[field],
            );

            dto.data[availableFieldKey] = '?';
            expect(dto.data).toMatchObject(esResult.body._source ?? {});
          } else {
            const updatedFeedback = await feedbackService.findById({
              channelId: channel.id,
              feedbackId: feedback.id,
            });

            ['id', 'createdAt', 'updatedAt', 'issues'].forEach(
              (field) => delete updatedFeedback[field],
            );

            dto.data[availableFieldKey] = '?';
            expect(dto.data).toMatchObject(updatedFeedback);
          }
        });
    });
  });

  describe('old feedback deletion test', () => {
    it('should create feedbacks and delete feedbacks within specific date range', async () => {
      const dto: Record<string, string | number | string[] | number[]> = {};
      fields
        .filter(
          ({ key }) =>
            key !== 'id' &&
            key !== 'issues' &&
            key !== 'createdAt' &&
            key !== 'updatedAt',
        )
        .forEach(({ key, format, options }) => {
          dto[key] = getRandomValue(format, options);
        });

      dto.createdAt = DateTime.now().minus({ month: 7 }).toFormat('yyyy-MM-dd');
      await request(app.getHttpServer() as Server)
        .post(`/admin/projects/${project.id}/channels/${channel.id}/feedbacks`)
        .set('x-api-key', `${process.env.MASTER_API_KEY}`)
        .send(dto)
        .expect(201);

      dto.createdAt = DateTime.now().minus({ days: 1 }).toFormat('yyyy-MM-dd');
      await request(app.getHttpServer() as Server)
        .post(`/admin/projects/${project.id}/channels/${channel.id}/feedbacks`)
        .set('x-api-key', `${process.env.MASTER_API_KEY}`)
        .send(dto)
        .expect(201);

      await tenantService.deleteOldFeedbacks();

      const findFeedbackDto: FindFeedbacksByChannelIdRequestDtoV2 = {
        defaultQueries: [
          {
            key: 'createdAt',
            value: {
              gte: DateTime.now().minus({ years: 1 }).toFormat('yyyy-MM-dd'),
              lt: DateTime.now().toFormat('yyyy-MM-dd'),
            },
            condition: QueryV2ConditionsEnum.BETWEEN,
          },
        ],
        operator: 'AND',
        limit: 10,
        page: 1,
      };

      return request(app.getHttpServer() as Server)
        .post(
          `/admin/projects/${project.id}/channels/${channel.id}/feedbacks/search`,
        )
        .set('Authorization', `Bearer ${accessToken}`)
        .send(findFeedbackDto)
        .expect(201)
        .then(({ body }: { body: FindFeedbacksByChannelIdResponseDto }) => {
          expect(body.meta.itemCount).toBe(1);
        });
    });
  });

  afterAll(async () => {
    await clearEntities([tenantRepo, projectRepo, channelRepo, fieldRepo]);
    const delay = (ms: number) =>
      new Promise((resolve) => setTimeout(resolve, ms));

    await delay(500);
    await app.close();
  });
});
