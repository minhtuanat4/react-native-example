import { Env, Env_Service } from "@/constants/env";
import { useLoading } from "@/provider/loading_provider";

const useBaseApi = () => {
    const { setIsLoading } = useLoading();
    Env_Service
    const callApi = async (
        end_url: string,
        method: "GET" | "POST" = "GET",
        body?: any
    ): Promise<any> => {
        const url = Env.alpha + Env_Service.vtc_pay + end_url;
        try {
            setIsLoading(true);
            console.log('Call APi');
            const response = await fetch(url, {
                method,
                headers: {
                    "Content-Type": "application/json",
                },
                body: method == "POST" ? JSON.stringify(body) : undefined
            });
            console.log(response);
            if (!response.ok) {
                throw new Error(`API error: ${response.status}`);
            }
            const json = await response.json();
            console.log("Data:", json);
            return json;
        } finally {
            setIsLoading(false);
        }
    };
    return { callApi };

}

export default useBaseApi;