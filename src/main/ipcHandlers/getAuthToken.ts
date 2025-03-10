import {session} from "electron";

export async function getAuthToken(url: string) {
   const cookies = await session.defaultSession.cookies.get({
      url,
      name: 'jwtToken'
   });

   return cookies.length > 0 ? cookies[0].value : null;
}