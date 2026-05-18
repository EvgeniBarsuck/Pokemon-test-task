import { Module } from '@nestjs/common';
import { ConfigModule, ConfigType } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { appConfig, databaseConfig, listsConfig, pokemonConfig, validationSchema } from './config';
import { HealthController } from './health.controller';
import { ListsModule } from './lists/lists.module';
import { PokemonModule } from './pokemon/pokemon.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [appConfig, databaseConfig, pokemonConfig, listsConfig],
      validationSchema,
    }),
    MongooseModule.forRootAsync({
      inject: [databaseConfig.KEY],
      useFactory: (config: ConfigType<typeof databaseConfig>) => ({
        uri: config.mongoUri,
      }),
    }),
    PokemonModule,
    ListsModule,
  ],
  controllers: [HealthController],
})
export class AppModule {}
