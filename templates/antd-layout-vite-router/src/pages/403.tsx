import { Result,Button,Flex } from "antd";

export default function NotFound(){
    return(
        <Flex style={{width:"100vw",height:"100vh"}} align="center" justify="center">
        <Result
            status="403"
            title="403"
            subTitle="No permission to access"
            extra={<Button type="primary" onClick={()=>{history.back()}}>Back</Button>}
        />
        </Flex>
    )
}
