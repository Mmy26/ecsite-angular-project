// Angularのコア機能、入力プロパティのためのInput、依存性注入のためのinjectをインポートします。
import { Component, Input, inject } from '@angular/core';
// 商品データの型定義をインポートします。
import { Product } from '../../models/product.model';
// ngIfやngForなどの一般的なディレクティブを使用するために必要です。
import { CommonModule } from '@angular/common';
// 商品関連のデータ操作を行うサービスをインポートします。
import { ProductService } from '../../services/product.service';

// このコンポーネントのメタデータを定義します。
@Component({
  selector: 'app-product-card', // このコンポーネントがHTMLで使われる際のタグ名です。
  standalone: true, // このコンポーネントが独立して動作することを示します。
  imports: [CommonModule], // このコンポーネントが使用する他のモジュールやコンポーネントです。
  templateUrl: './product-card.component.html', // このコンポーネントのHTMLテンプレートファイルのパスです。
  styleUrl: './product-card.component.css', // このコンポーネントのスタイルシートファイルのパスです。
})
// 商品カードコンポーネントです。個々の商品情報を表示し、カートに追加する機能を提供します。
export class ProductCardComponent {
  // 親コンポーネントから商品データを受け取るための入力プロパティです。
  // '!' は、このプロパティが必ず初期化されることを示します。
  @Input() product!: Product;

  // ProductServiceを注入（利用可能にする）します。商品データの取得や操作に使います。
  private productService: ProductService = inject(ProductService);

  // 商品をカートに追加するメソッドです。
  // ProductServiceのonAddToCart$（商品がカートに追加されたことを通知するイベント）に、
  // 追加された商品データを送信します。
  public addToCart(addedProduct: Product): void {
    this.productService.onAddToCart$.next(addedProduct);
  }
}
