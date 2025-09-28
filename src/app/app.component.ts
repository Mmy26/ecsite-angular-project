// Angularのコア機能と、依存性注入のためのinjectをインポートします。
import { Component, inject } from '@angular/core';
// ルーティング機能を提供します。
import { RouterOutlet } from '@angular/router';
// ngIfやngForなどの一般的なディレクティブを使用するために必要です。
import { CommonModule } from '@angular/common';
// 商品関連のデータ操作を行うサービスをインポートします。
import { ProductService } from './services/product.service';
// 商品データの型定義をインポートします。
import { Product } from './models/product.model';
// 非同期処理の購読を管理するためのSubscriptionをインポートします。
import { Subscription } from 'rxjs';

// このコンポーネントのメタデータを定義します。
@Component({
  selector: 'app-root', // このコンポーネントがHTMLで使われる際のタグ名です。
  standalone: true, // このコンポーネントが独立して動作することを示します。
  imports: [RouterOutlet, CommonModule], // このコンポーネントが使用する他のモジュールやコンポーネントです。
  templateUrl: './app.component.html', // このコンポーネントのHTMLテンプレートファイルのパスです。
  styleUrl: './app.component.css', // このコンポーネントのスタイルシートファイルのパスです。
})
// アプリケーションのメインコンポーネントです。
export class AppComponent {
  // アプリケーションのタイトルです。
  public title = 'angular-project';
  // ProductServiceを注入（利用可能にする）します。商品データの取得や操作に使います。
  private productService: ProductService = inject(ProductService);
  // カートが表示されているかどうかを管理するフラグです。初期値は非表示（false）です。
  public isCartVisible: boolean = false;
  // カートに入っている商品のリストです。初期値は空の配列です。
  public cartItems: Product[] = [];

  // 商品がカートに追加された際の購読を管理するための変数です。
  private addToCartSubscription: Subscription;

  // コンポーネントが作成されるときに一度だけ実行される初期化処理です。
  constructor() {
    // ProductServiceのonAddToCart$（商品がカートに追加されたことを通知するイベント）を購読します。
    // 商品が追加されるたびに、その商品をcartItemsの先頭に追加します。
    this.addToCartSubscription = this.productService.onAddToCart$.subscribe(
      (res: Product) => {
        this.cartItems.unshift(res); // 新しい商品をリストの先頭に追加します。
      }
    );
  }

  // コンポーネントが破棄される直前に実行されるクリーンアップ処理です。
  // メモリリークを防ぐために、購読を解除します。
  public ngOnDestroy(): void {
    this.addToCartSubscription.unsubscribe(); // 購読を解除します。
  }

  // カートの表示/非表示を切り替えるメソッドです。
  public showCart(): void {
    this.isCartVisible = !this.isCartVisible; // isCartVisibleの値を反転させます。
  }

  // ngForループでアイテムを効率的に追跡するためのメソッドです。
  // パフォーマンスを向上させ、リストの変更時にDOMの再描画を最小限に抑えます。
  public trackByIndex(index: number, item: Product): number {
    return index; // アイテムのインデックスを返します。
  }

  public removeProduct(index: number): void {
    this.cartItems.splice(index, 1);
  }

  public getTotalQuantity(): number {
    return this.cartItems.length;
  }

  public getTotalPrice(): number {
    return this.cartItems.reduce((total, item) => total + item.price, 0);
  }
}
