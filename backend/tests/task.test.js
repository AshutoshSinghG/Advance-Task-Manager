const request = require('supertest');
const app = require('../src/app');
const User = require('../src/models/User');
const Task = require('../src/models/Task');
const connectDB = require('../src/config/database');
const mongoose = require('mongoose');

describe('Task Tests', () => {
    let token;
    let userId;

    beforeAll(async () => {
        await connectDB();

        // Register and get token
        const res = await request(app)
            .post('/api/auth/register')
            .send({
                name: 'Test User',
                email: 'test@example.com',
                password: 'password123',
            });

        token = res.body.data.accessToken;
        userId = res.body.data.user._id;
    });

    afterAll(async () => {
        await User.deleteMany({});
        await Task.deleteMany({});
        await mongoose.connection.close();
    });

    afterEach(async () => {
        await Task.deleteMany({});
    });

    describe('POST /api/tasks', () => {
        it('should create a new task', async () => {
            const res = await request(app)
                .post('/api/tasks')
                .set('Authorization', `Bearer ${token}`)
                .send({
                    title: 'Test Task',
                    description: 'Test Description',
                    status: 'todo',
                    priority: 'high',
                    dueDate: new Date(Date.now() + 86400000).toISOString(), // Tomorrow
                });

            expect(res.statusCode).toBe(201);
            expect(res.body.success).toBe(true);
            expect(res.body.data.task).toHaveProperty('title', 'Test Task');
        });

        it('should validate required fields', async () => {
            const res = await request(app)
                .post('/api/tasks')
                .set('Authorization', `Bearer ${token}`)
                .send({
                    title: 'Test Task',
                });

            expect(res.statusCode).toBe(400);
        });

        it('should not create task without authentication', async () => {
            const res = await request(app)
                .post('/api/tasks')
                .send({
                    title: 'Test Task',
                    description: 'Test Description',
                    dueDate: new Date(Date.now() + 86400000).toISOString(),
                });

            expect(res.statusCode).toBe(401);
        });
    });

    describe('GET /api/tasks', () => {
        beforeEach(async () => {
            // Create test tasks
            await Task.create([
                {
                    title: 'Task 1',
                    description: 'Description 1',
                    status: 'todo',
                    priority: 'high',
                    dueDate: new Date(Date.now() + 86400000),
                    createdBy: userId,
                },
                {
                    title: 'Task 2',
                    description: 'Description 2',
                    status: 'in-progress',
                    priority: 'medium',
                    dueDate: new Date(Date.now() + 172800000),
                    createdBy: userId,
                },
            ]);
        });

        it('should get all tasks', async () => {
            const res = await request(app)
                .get('/api/tasks')
                .set('Authorization', `Bearer ${token}`);

            expect(res.statusCode).toBe(200);
            expect(res.body.data.tasks).toHaveLength(2);
            expect(res.body.data).toHaveProperty('pagination');
        });

        it('should filter tasks by status', async () => {
            const res = await request(app)
                .get('/api/tasks?status=todo')
                .set('Authorization', `Bearer ${token}`);

            expect(res.statusCode).toBe(200);
            expect(res.body.data.tasks).toHaveLength(1);
            expect(res.body.data.tasks[0]).toHaveProperty('status', 'todo');
        });

        it('should support pagination', async () => {
            const res = await request(app)
                .get('/api/tasks?page=1&limit=1')
                .set('Authorization', `Bearer ${token}`);

            expect(res.statusCode).toBe(200);
            expect(res.body.data.tasks).toHaveLength(1);
            expect(res.body.data.pagination.totalPages).toBe(2);
        });
    });

    describe('PUT /api/tasks/:id', () => {
        let taskId;

        beforeEach(async () => {
            const task = await Task.create({
                title: 'Original Title',
                description: 'Original Description',
                status: 'todo',
                priority: 'low',
                dueDate: new Date(Date.now() + 86400000),
                createdBy: userId,
            });
            taskId = task._id;
        });

        it('should update a task', async () => {
            const res = await request(app)
                .put(`/api/tasks/${taskId}`)
                .set('Authorization', `Bearer ${token}`)
                .send({
                    title: 'Updated Title',
                    status: 'done',
                });

            expect(res.statusCode).toBe(200);
            expect(res.body.data.task).toHaveProperty('title', 'Updated Title');
            expect(res.body.data.task).toHaveProperty('status', 'done');
        });

        it('should not update non-existent task', async () => {
            const fakeId = new mongoose.Types.ObjectId();
            const res = await request(app)
                .put(`/api/tasks/${fakeId}`)
                .set('Authorization', `Bearer ${token}`)
                .send({
                    title: 'Updated Title',
                });

            expect(res.statusCode).toBe(404);
        });
    });

    describe('DELETE /api/tasks/:id', () => {
        let taskId;

        beforeEach(async () => {
            const task = await Task.create({
                title: 'Test Task',
                description: 'Test Description',
                status: 'todo',
                priority: 'low',
                dueDate: new Date(Date.now() + 86400000),
                createdBy: userId,
            });
            taskId = task._id;
        });

        it('should delete a task', async () => {
            const res = await request(app)
                .delete(`/api/tasks/${taskId}`)
                .set('Authorization', `Bearer ${token}`);

            expect(res.statusCode).toBe(200);

            const task = await Task.findById(taskId);
            expect(task).toBeNull();
        });
    });
});
