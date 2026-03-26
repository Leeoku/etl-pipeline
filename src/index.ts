import { sourceApiUrl } from "./config";
import { fetchData } from "./utils/extract";
async function runPipeline () {
    await fetchData(sourceApiUrl)
}

runPipeline()