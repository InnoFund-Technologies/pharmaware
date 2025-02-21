import {session} from "electron";

export default async function fetchApi(url: string, options?: RequestInit) {
  const [token] = await session.defaultSession.cookies.get({name: 'jwtToken'});
  const defaultHeaders = {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token?.value}`
  }
  const headers = {...defaultHeaders, ...options?.headers};

  const fetchOptions: RequestInit = {
    method: options?.method || 'GET',
    headers,
    body: options?.body as string | null | undefined
  };

  return fetch(url, fetchOptions).then((response) => {
    if (response.ok) {
      return response.json()
    }
    return console.error('Failed to fetch data')
  }).catch((error) => {
    console.error('An error occurred', error)
    throw error
  })

}