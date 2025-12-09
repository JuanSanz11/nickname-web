export async function postNickname(nickname: string) {
  const res = await fetch('http://localhost:4000/nicknames', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ nickname }),
  });

  if (!res.ok) {
    throw new Error('Failed to post nickname');
  }

  const data = await res.json();
  return data.nicknames;
}
