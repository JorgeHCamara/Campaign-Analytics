import { Module } from "@nestjs/common";
import { AppController } from "./app.controller";
import { Campaign } from "./campaigns/entities/campaign.entity";
import { TypeOrmModule } from "@nestjs/typeorm";
import { AppService } from "./app.service";
import { CampaignsModule } from "./campaigns/campaigns.module";
import { ConfigModule } from "@nestjs/config";

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRoot({
      type: "postgres",
      host: process.env.DB_HOST,
      port: parseInt(process.env.DB_PORT || "5432", 10),
      username: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      entities: [Campaign],
      synchronize: true, // auto creates tables — safe for dev only - disable before production
    }),
    CampaignsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
