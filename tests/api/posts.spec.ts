import {test,  expect } from "@playwright/test";


const api = 'https://jsonplaceholder.typicode.com';

test('GET returns a post', async ({ request }) => {
    const res = await request.get (`${api}/posts/1`);
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.id).toBe(1);
    expect(body).toHaveProperty('title');
});

test('POST creates a post', async ({ request }) => {
    const res = await request.post(`${api}/posts`, {
        data : { title: 'qa', body: 'practise', userId: 1 },
    });
    expect(res.status()).toBe(201);
    const body = await res.json();
    expect (body.title).toBe('qa');
});

test('get return 404 for a missing post' , async ({ request }) => {
   const res = await request.get(`${api}/posts/99999`);
    expect(res.status()).toBe(404); 
});

test('GET returns a user', async ({ request }) => {
  const res = await request.get(`${api}/users/1`);
  expect(res.status()).toBe(200);
  const body = await res.json();
  expect(body.name).toBe('Leanne Graham');
});


test ('PUT replaces a post' , async ({ request }) => {
    const res = await request.put(`${api}/posts/1`, {
        data : { id: 1, title: 'new title', body: 'new body', userId:1 },
    });
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.title).toBe('new title');
});

test('PATCH changes only the title', async ({ request }) => {
    const res = await request.patch(`${api}/posts/1`, {
        data : { title : 'only title changed'},
    });
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.title).toBe('only title changed');
});

test('DELETE removes a post', async ({ request }) => {
    const res = await request.delete(`${api}/posts/1`);
    expect(res.status()).toBe(200);
});

