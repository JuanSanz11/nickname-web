export async function fetchNickname() {
  const res = await fetch('http://localhost:4000/nicknames');
  if (!res.ok) {
    throw new Error('Failed to fetch nickname');
  }
  const data = await res.json();
  return data.nicknames;
}
