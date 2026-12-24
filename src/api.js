export async function api(method, url, body) {
  const form = body instanceof FormData;
  let res;
  try {
    res = await fetch(`/api${url}`, {
      method,
      headers: body && !form ? { 'Content-Type': 'application/json' } : undefined,
      body: form ? body : body && JSON.stringify(body),
    });
  } catch {
    throw new Error('Không kết nối được máy chủ. Hãy kiểm tra mạng rồi thử lại.');
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw Object.assign(new Error(data.error || 'Có lỗi xảy ra. Hãy thử lại.'), { status: res.status });
  return data;
}
