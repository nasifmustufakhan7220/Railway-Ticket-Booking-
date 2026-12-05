import { cookies } from "next/headers";

export async function getSession(){
    const cookieStore = await cookies();

    const response = await fetch(`${process.env.API_URL}/api/auth/get-session`,{
        headers:{
            cookie: cookieStore.toString(),
        },
        cache: "no-store",
    });

    if(!response.ok){
        return null;
    }

    const session = await response.json();
    return session;
}