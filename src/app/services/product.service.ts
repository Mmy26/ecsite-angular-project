// Angularの依存性注入システムでサービスとして利用可能にするためのデコレータをインポートします。
import { Injectable } from '@angular/core';
// イベントストリームを作成し、複数のオブザーバーに値をマルチキャストするためのSubjectをインポートします。
import { Subject } from 'rxjs';
// 商品データの型定義をインポートします。
import { Product } from '../models/product.model';

// このサービスがアプリケーション全体で利用可能であることを示します。
// 'root'を指定することで、アプリケーションのルートインジェクターで提供され、シングルトンとして機能します。
@Injectable({
  providedIn: 'root',
})
// 商品関連のデータ操作やイベント通知を管理するサービスです。
export class ProductService {
  // サービスのコンストラクタです。現時点では特別な初期化処理はありません。
  constructor() {}

  // 商品がカートに追加されたことを通知するためのSubjectです。
  // このSubjectを購読することで、他のコンポーネントはカートへの追加イベントを監視できます。
  // .next()メソッドを使って新しい商品データを送信します。
  public onAddToCart$: Subject<Product> = new Subject<Product>();
}
