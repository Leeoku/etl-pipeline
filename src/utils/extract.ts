import {z} from "zod";
import { PostArraySchema, type Post } from "../types"

const delay = (ms: number) => new Promise (resolve => setTimeout(resolve, ms));

export async function fetchData (url: string): Promise<Post[]> {
    const maxAttempts = 3;
    let attempts = 0;
    while (attempts <  maxAttempts) {
        try {
            const response = await fetch(url);
            if (!response.ok) throw new Error(`HTTP error: ${response.status}`);
            const responseData:unknown = await response.json();
            const result = PostArraySchema.parse(responseData);
            return result
        }
        catch (e) {
            if (e instanceof z.ZodError){
                throw new Error(`Data Validation failed: ${e.message}`, {cause: e})
            }
            console.error(`Attempt ${attempts} failed with error: ${e}`)
            attempts +=1;
            if (attempts < maxAttempts){
                await delay(2 ** attempts * 1000)
            }
        } 
        }
    throw new Error(`Failed to fetch data with ${maxAttempts} attempts`)};
