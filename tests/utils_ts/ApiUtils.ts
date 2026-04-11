export class ApiUtils
{
    apiContext : any;
    loginPayload: string;

    constructor(apiContext: any, loginPayload: string)
    {
        this.apiContext = apiContext;
        this.loginPayload = loginPayload;

    }

    async getToken()
    {
        //Login API
        const apiResponse = await this.apiContext.post(
            "https://rahulshettyacademy.com/api/ecom/auth/login", 
            {data: this.loginPayload}
        )

        // expect((apiResponse).ok()).toBeTruthy();
        const loginResponse = await apiResponse.json();

        const token = loginResponse.token;
        console.log(token);
        return token;
    }

    async createOrder(orderPayload: string)
    {
        let response = {token : String, orderId: String};
        response.token = await this.getToken();

        //place order API
        const orderResponse =  await this.apiContext.post( "https://rahulshettyacademy.com/api/ecom/order/create-order",
                    {
                        data : orderPayload,
                        headers: {
                            'Authorization': response.token,
                            'Content-Type': "application/json"
                        },
                    }
        
                )
        
                const orderResponseJson =  await orderResponse.json();
        
                console.log(orderResponseJson);
                const orderId = await orderResponseJson.orders[0];
                response.orderId = orderId;
                console.log(response.orderId);
                return response;
    }
}