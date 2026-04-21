import { Module } from '@nestjs/common';
import { AlgoliaProductSearch } from './algolia-product.search';
import { ElasticsearchProductSearch } from './elasticsearch-product.search';
import { PostgresProductSearch } from './postgres-product.search';
import { SearchController } from './search.controller';
import { SearchService } from './search.service';

@Module({
  controllers: [SearchController],
  providers: [
    AlgoliaProductSearch,
    ElasticsearchProductSearch,
    PostgresProductSearch,
    SearchService,
  ],
  exports: [SearchService],
})
export class SearchModule {}
