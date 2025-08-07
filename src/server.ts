import dotenv from 'dotenv';
import { initializedDatabse } from './config/database';
import { App } from './app';
dotenv.config();
async function server(): Promise<void>{
    try{
        console.log('Initializing the database connection');
        await initializedDatabse();

        const app = new App();
        const port = parseInt(process.env.PORT || '3000');

        app.listen(port);
    }catch(error){
        console.error('Failed to start the application',error);
        process.exit(1)
    }
}
server();