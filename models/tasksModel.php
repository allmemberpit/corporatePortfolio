<?php
// スクリプト全体のタイムゾーンを日本時間に設定
    date_default_timezone_set('Asia/Tokyo');
class tasksModel {
    private $pdo;

    public function __construct() {
        try {
            // SQLiteデータベースファイルに接続
            $this->pdo = new PDO('sqlite:' . __DIR__ . '/../database.sqlite');
            $this->pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
        } catch (PDOException $e) {
            die('データベース接続エラー: ' . $e->getMessage());
        }
    }
    public function getAllName(){
        $stmt = $this->pdo->query("SELECT id, name FROM users");
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }
    //新規タスクの作成
    public function createTask($reqId,$userId,$taskName,$limit_date,$requiredJson){
        try {
            // 1. トランザクション開始
            $this->pdo->beginTransaction();
    
            $sqlLeave = "INSERT INTO tasks (user_id, requester,name, limit_date, progress, required
                         ) VALUES (:userId, :reqId,:name, :limit_date, 0, :required)";

            $stmtLeave = $this->pdo->prepare($sqlLeave);
            $stmtLeave->bindValue(':userId', $userId, PDO::PARAM_STR);
            $stmtLeave->bindValue(':reqId', $reqId, PDO::PARAM_STR); 
            $stmtLeave->bindValue(':name', $taskName, PDO::PARAM_STR); 
            $stmtLeave->bindValue(':limit_date', $limit_date, PDO::PARAM_STR);
            $stmtLeave->bindValue(':required', $requiredJson, PDO::PARAM_STR);
            $stmtLeave->execute();

            // すべて成功したらコミット（DBへ確定保存）
            $this->pdo->commit();
            return '新規タスクを発行しました'; // 成功した場合は true を返す
        } catch (Exception $e) {
            // エラーが発生した場合はロールバック（途中の書き込みを取り消し）
            $this->pdo->rollBack();
            $message = '新規タスクエラー: ' . $e->getMessage();
            error_log($message);
            return $message;
        }
    }
}