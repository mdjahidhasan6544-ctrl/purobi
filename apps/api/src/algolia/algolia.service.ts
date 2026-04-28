import { Injectable, Logger } from '@nestjs/common';
import * as algolia from 'algoliasearch';

@Injectable()
export class AlgoliaService {
  private readonly logger = new Logger(AlgoliaService.name);
  private client: any;

  constructor() {
    const appId = process.env.ALGOLIA_APP_ID;
    const apiKey = process.env.ALGOLIA_API_KEY;

    if (appId && apiKey) {
      const createClient =
        (algolia as any).algoliasearch ?? (algolia as any).default ?? algolia;

      if (typeof createClient === 'function') {
        this.client = createClient(appId, apiKey);
      } else {
        this.logger.warn(
          'Algolia client factory unavailable. Search will not be synchronized.',
        );
      }
    } else {
      this.logger.warn(
        'Algolia keys not configured. Search will not be synchronized.',
      );
    }
  }

  async saveProduct(product: any) {
    if (!this.client) return;
    try {
      const object = {
        objectID: product.id,
        name: product.name,
        description: product.description,
        price: product.price,
        category: product.category,
        material: product.material,
        slug: product.slug,
        image: product.media?.[0]?.url,
      };

      if (typeof this.client.initIndex === 'function') {
        const index = this.client.initIndex(
          process.env.ALGOLIA_INDEX_NAME || 'products',
        );
        await index.saveObject(object);
      } else if (typeof this.client.saveObject === 'function') {
        await this.client.saveObject({
          indexName: process.env.ALGOLIA_INDEX_NAME || 'products',
          body: object,
        });
      }

      this.logger.log(`Synced product ${product.id} to Algolia`);
    } catch (e) {
      this.logger.error('Failed to sync to Algolia', e);
    }
  }

  async deleteProduct(id: string) {
    if (!this.client) return;
    try {
      if (typeof this.client.initIndex === 'function') {
        const index = this.client.initIndex(
          process.env.ALGOLIA_INDEX_NAME || 'products',
        );
        await index.deleteObject(id);
      } else if (typeof this.client.deleteObject === 'function') {
        await this.client.deleteObject({
          indexName: process.env.ALGOLIA_INDEX_NAME || 'products',
          objectID: id,
        });
      }

      this.logger.log(`Deleted product ${id} from Algolia`);
    } catch (e) {
      this.logger.error('Failed to delete from Algolia', e);
    }
  }
}
