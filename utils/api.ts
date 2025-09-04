import axios from "axios";

const isServer = typeof window === "undefined";

const APIURL = process.env.NEXT_PUBLIC_API_URL;
const TENANT_ID = isServer
  ? process.env.NEXT_X_TENANT_ID
  : process.env.NEXT_PUBLIC_TENANT_ID;

export const instance = axios.create({
  baseURL: APIURL,
  timeout: 30000,
  headers: {
    "x-tenant-id": TENANT_ID,
    "Content-Type": "application/json",
  },
});
