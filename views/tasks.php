<!DOCTYPE html>
<html lang="ja">
<head>
    <meta charset="UTF-8">
    <title>タスク作成</title>
    <link rel="stylesheet" href="/views/css/input.css">
    <link rel="stylesheet" href="/views/css/header.css">
    <link rel="stylesheet" href="/views/css/tasks.css">
    <script src="/views/js/table.js"></script>
    <script src="/views/js/toggle.js"></script>
    <script src="/views/js/tasks.js"></script>
</head>
<body>
    <header class="portal-header">
        <div class="header-container">
            <!-- ロゴやサイト名 -->
            <div class="header-logo">
                <a href="index.php?action=dashboard">社内ポータル</a>
            </div>

            <!-- ユーザー名-->
            <div class="header-name">
                <p><?= htmlspecialchars($name, ENT_QUOTES, 'UTF-8') ?></p>
            </div>
            <!-- クリック用のメニューボタン（ハンバーガーボタンなど） -->
            <button type="button" class="menu-toggle-btn" id="menuToggle">
                <span class="bar"></span>
                <span class="bar"></span>
                <span class="bar"></span>
                <span class="btn-text">メニュー</span>
            </button>
        </div>

        <!-- 下に伸びるメニュー領域（初期状態は閉じている） -->
        <nav class="dropdown-menu" id="dropdownMenu">
            <ul>
                <?php require_once __DIR__ . '/navigation.php';
                $navItems = getNavItems($name);
                foreach ($navItems as $item): ?>
                    <?php 
                        // 管理者専用ページの権限チェック
                        if (!empty($item['admin_only']) && (!isset($_SESSION['role']) || $_SESSION['role'] !== 'admin')) {
                            continue;
                        }
                        /*if($item['label'] === 'ダッシュボード') {
                            continue; // ダッシュボードは表示しない
                        } */
                    ?>
                    <li><a <?php if (!empty($item['id'])): ?>
                            id="<?= htmlspecialchars($item['id'], ENT_QUOTES, 'UTF-8') ?>"
                        <?php endif; ?>
                        <?php if (!empty($item['act'])): ?>
                            href="<?= htmlspecialchars($item['act'], ENT_QUOTES, 'UTF-8') ?>"
                        <?php endif; ?>>
                        <?= htmlspecialchars($item['label'], ENT_QUOTES, 'UTF-8') ?>
                    </a></li>
                <?php endforeach; ?>
            </ul>
        </nav>
    </header>
    <div class="container">
        <h2>タスク作成</h2>
        <p><?= htmlspecialchars($message, ENT_QUOTES, 'UTF-8') ?></p>
        <form id="createTask" action="/index.php?action=createTask" method="post" onsubmit="confirmTask()">
            <div>
                <input type="hidden" name="id" value="<?= htmlspecialchars($userId, ENT_QUOTES, 'UTF-8') ?>">
                <label for="nameSearch">依頼相手:</label>
                <input type="text" id="nameSearch" autocomplete="off">
            </div>
            <div class="overlay-wrap">
                <label for="nameSelect" id="memberLabel">対象メンバー:</label>
                <script>
                    //javascriptファイルにphpの値を渡すのが面倒なため、viewのscriptに書く
                    let allUsers = <?= json_encode($nameList, JSON_UNESCAPED_UNICODE | JSON_HEX_TAG | JSON_HEX_AMP) ?>;
                </script>
                <select id="nameSelect" name="userName">
                    <option value="">選択してください</option>
                    <?php foreach ($nameList as $name):?>
                        <option value="<?= htmlspecialchars($name['id'], ENT_QUOTES, 'UTF-8') ?>">
                            <?= htmlspecialchars($name['name'], ENT_QUOTES, 'UTF-8') ?>
                        </option>
                    <?php endforeach; ?>
                    <!--<option value="">読み込み中...</option>-->
                </select>  
            </div>
            <div>
                <label for='taskName'>タスク名:</label>
                <input type="text" name="taskName" rows="1" cols="20" autocomplete="off" required>
            </div>
            <div>
                <label for="limit_date">期日:</label>
                <input id="limit" type="date" name="limit_date" cols="20" rows="1" required>
            </div>
            <div>
                <label>必要スキル:</label>
                <button class="btn" type="button" id="appendRequired">要求スキルを追加</button>
            </div>
            <div id="requiredSkillsContainer">
                <div class="skill-row align-top" data-index="0">
                    <select name="required_skills[0][skill]">
                        <option value="">選択してください</option>
                        <option value="word">Word</option>
                        <option value="excel">Excel</option>
                        <option value="powerpoint">PowerPoint</option>
                        <option value="outlook">Outlook</option>
                        <option value="spreadsheet">スプレッドシート</option>
                        <option value="teams">Microsoft Teams / Slack</option>
                        <option value="adobe">Adobe Acrobat</option>
                        <option value="cloud">クラウドストレージ</option>
                        <option value="accounting">会計・経理ソフト</option>
                        <option value="erp">基幹システム・ERP / 販売管理ソフト</option>
                        <option value="python">Python</option>
                        <option value="html">HTML5・CSS3</option>
                        <option value="javascript">JavaScript</option>
                        <option value="typescript">TypeScript</option>
                        <option value="php">PHP</option>
                        <option value="java">Java</option>
                        <option value="csharp">C#</option>
                        <option value="cplusplus">C++</option>
                        <option value="sql">SQL</option>
                        <option value="go">Go (Golang)</option>
                        <option value="ruby">Ruby</option>
                    </select>
                    <div class="profileInput">
                        <label><input type="radio" name="required_skills[0][level]" value="2" checked>一年未満</label>
                        <label><input type="radio" name="required_skills[0][level]" value="3">一年以上</label>
                        <label><input type="radio" name="required_skills[0][level]" value="4">二年以上</label>
                        <label><input type="radio" name="required_skills[0][level]" value="5">三年以上</label>
                    </div>
                    <button type="button" class="remove-skill-btn">削除</button>
                </div>
            </div>
            
            <input id="submitBtn" type="submit" class="btn submit" value="送信">
        </form>
    </div>
</body>
</html>