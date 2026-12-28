import React from 'react';

export function AsyncAwait() {
  // 1: «Перепиши с async/await»

  async function fetchUserMock(shouldFail: boolean): Promise<{ id: number; name: string }> {
    await new Promise(resolve => setTimeout(resolve, 1000));
    if (!shouldFail) {
      return { id: 1, name: 'Alice' };
    } else {
      throw new Error('Сервер не отвечает');
    }
  }

  async function fetchAvatarMock(userId: number): Promise<string> {
    await new Promise(resolve => setTimeout(resolve, 500));
    if (userId === 1) {
      return `/avatars/user_${userId}.jpg`;
    } else {
      throw new Error('Аватар не найден');
    }
  }

  async function fetchUserWithAvatar(shouldFail: boolean): Promise<{ id: number; name: string; avatarUrl: string }> {
    const fetchUserMockResponse = await fetchUserMock(shouldFail);
    const fetchAvatarMockResponse = await fetchAvatarMock(fetchUserMockResponse.id);
    return {
      id: fetchUserMockResponse.id,
      name: fetchUserMockResponse.name,
      avatarUrl: fetchAvatarMockResponse,
    };
  }

  // fetchUserWithAvatar(false)
  //   .then(r => console.log(r))
  //   .catch(e => console.log(e));

  interface Post {
    id: number;
    title: string;
    body: string;
    userId: number;
  }

  interface Comment {
    id: number;
    postId: number;
    body: string;
    email: string;
  }

  // Мок-функции (имитируют реальные API-запросы)
  async function fetchPost(postId: number): Promise<Post> {
    // Имитация запроса к /api/posts/:id
    await new Promise(resolve => setTimeout(resolve, 500));

    if (postId === 1) {
      return {
        id: 1,
        title: 'Мой первый пост',
        body: 'Это содержимое моего первого поста...',
        userId: 1,
      };
    }
    throw new Error(`Пост с id ${postId} не найден`);
  }

  // 2: «Получение поста с комментариями» (реальный сценарий)
  async function fetchComments(postId: number): Promise<Comment[]> {
    // Имитация запроса к /api/posts/:id/comments
    await new Promise(resolve => setTimeout(resolve, 300));

    if (postId === 1) {
      return [
        { id: 1, postId: 1, body: 'Отличный пост!', email: 'user1@example.com' },
        { id: 2, postId: 1, body: 'Спасибо за информацию', email: 'user2@example.com' },
      ];
    }
    return []; // у поста может не быть комментариев
  }

  async function fetchPostWithComments(postId: number): Promise<{ post: Post; comments: Comment[] }> {
    const [post, comments] = await Promise.all([fetchPost(postId), fetchComments(postId)]);
    return { post, comments };
  }

  // fetchPostWithComments(1)
  //   .then(post => console.log(post))
  //   .catch(console.error);

  // 3: «Страница с пользователями» (реальный сценарий)
  interface User {
    id: number;
    name: string;
    email: string;
  }

  // Мок-база данных (имитация сервера)
  const MOCK_USERS: User[] = Array.from({ length: 25 }, (_, i) => ({
    id: i + 1,
    name: `User ${i + 1}`,
    email: `user${i + 1}@example.com`,
  }));

  // Мок-функция: получает пользователей с пагинацией
  async function fetchUsers(page: number, limit: number = 10): Promise<User[]> {
    await new Promise(resolve => setTimeout(resolve, 300));

    const start = (page - 1) * limit;
    const end = start + limit;
    return MOCK_USERS.slice(start, end);
  }

  // Мок-функция: получает общее количество пользователей
  async function fetchTotalUsers(): Promise<number> {
    await new Promise(resolve => setTimeout(resolve, 200));
    return MOCK_USERS.length;
  }

  async function fetchUsersPage(
    page: number,
    limit: number,
  ): Promise<{ users: User[]; total: number; page: number; totalPages: number }> {
    const [users, total] = await Promise.all([fetchUsers(page, limit), fetchTotalUsers()]);
    const totalPages = Math.ceil(total / limit);
    return { users, total, page, totalPages };
  }

  // fetchUsersPage(1, 3).then(console.log);
  return <div></div>;
}
