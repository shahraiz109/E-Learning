import {createApi, fetchBaseQuery} from "@reduxjs/toolkit/query/react"
import { userLoggedIn } from "../auth/authSlice";


const baseUri = process.env.NEXT_PUBLIC_SERVER_URI
console.log(baseUri)


export const apiSlice = createApi({
    reducerPath:"api",
    baseQuery: fetchBaseQuery({
        baseUrl:baseUri,
    }),
    endpoints:(builder) => ({
        refreshToken: builder.query({
            query: (data) => ({
                url:"refreshtoken",
                method:"GET",
                credentials: "include" as const,
            })
        }),
            loadUser: builder.query({
            query: (data) => ({
                url:"me",
                method:"GET",
                credentials: "include" as const,
            }),
            async onQueryStarted(arg, { queryFulfilled, dispatch }) {
                try {
                  const result = await queryFulfilled;
        
                  dispatch(
                    userLoggedIn({
                      accessToken: result.data.activationToken,
                      user: result.data.user
                    })
                  );
                } catch (error: any) {
                  if (error?.error?.status !== 401) {
                    console.error(error);
                  }
                }
              },
        }),
    })
})

export const {useRefreshTokenQuery, useLoadUserQuery} = apiSlice;