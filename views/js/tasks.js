document.addEventListener('DOMContentLoaded', /*async */() => {
    const searchInput = document.getElementById('nameSearch');
    const selectEl = document.getElementById('nameSelect');
    /* MVCのAPIエンドポイントから非同期取得。する予定だったが、うまくいかないので中止
    await loadUsers();
    let allUsers = [];
    
    async function loadUsers() {
        try {
            const res = await fetch('/index.php?apiUserNames');
            if (!res.ok) throw new Error(`HTTP error: ${res.status}`);

            const data = await res.json();
            allUsers = Array.isArray(data) ? data : (data.users ?? []);
            renderOptions(allUsers);
        } catch (err) {
            console.error(err);
            selectEl.innerHTML = '<option value="">取得エラー</option>';
        }
    }
    */
    function renderOptions(users) {
        selectEl.innerHTML = '<option value="">選択してください</option>';
        users.forEach(user => {
            const opt = document.createElement('option');
            opt.value = user.id;
            opt.textContent = user.name;
            selectEl.appendChild(opt);
        });
    }

    searchInput.addEventListener('input', () => {
        const q = searchInput.value.trim().toLowerCase();
        const filtered = q === ''
            ? allUsers
            : allUsers.filter(u => u.name.toLowerCase().includes(q));
        let selectSize = filtered.length;
        const size = 5;
        if (selectSize <= size){
            selectEl.size = selectSize + 1;
        }else{
            selectEl.size = size + 1;
        }   
        renderOptions(filtered);
    });

    selectEl.addEventListener('change',()=>{
        selectEl.size = 1;
    });

    const skillContainer = document.getElementById('requiredSkillsContainer');
    const appendBtn = document.getElementById('appendRequired');

    // すでに0番目があるので次は1からスタート
    let skillIndex = skillContainer.querySelectorAll('.skill-row').length;
    const skills = ['Word', 'Excel', 'PowerPoint','Excel', 'PowerPoint','Outlook','スプレッドシート','Microsoft Teams / Slack','Adobe Acrobat','クラウドストレージ','会計・経理ソフト','基幹システム・ERP / 販売管理ソフト','Python','HTML5・CSS3', 'JavaScript','TypeScript', 'PHP','Java','C#','C++','SQL','Go (Golang)','Ruby'];
    const names  = ['word','excel','powerpoint','outlook','spreadsheet','teams','adobe','cloud','accounting','erp','python','html','javascript','typescript','php','java','csharp','cplusplus','sql','go','ruby'];
    const levels = ['一年未満', '一年以上', '二年以上', '三年以上'];

    appendBtn.addEventListener('click', () => {
        const idx = skillIndex++;
        const row = document.createElement('div');
        row.className = 'skill-row align-top';
        row.dataset.index = idx;

        // スキル名 <select> の組み立て
        const skillOptions = skills
            .map((s,i) => `<option value="${names[i]}">${s}</option>`)
            .join('');

        // スキルレベル <input type="radio"> の組み立て（idxごとにnameを一意にする）
        const levelRadios = levels
            .map((lv, i) => `
                <label>
                    <input type="radio" name="required_skills[${idx}][level]" value="${i+1}" ${i === 0 ? 'checked' : ''}>
                    ${lv}
                </label>
            `)
            .join('');

        row.innerHTML = `
            <select name="required_skills[${idx}][skill]" class="skill-select" required>
                <option value="">選択してください</option>
                ${skillOptions}
            </select>
            <div class="level-radios">
                ${levelRadios}
            </div>
            <button type="button" class="remove-skill-btn">削除</button>
        `;

        skillContainer.appendChild(row);
    });
    // 削除ボタンの処理（イベント委譲で後から追加された行にも対応）
    skillContainer.addEventListener('click', (e) => {
        if (e.target.classList.contains('remove-skill-btn')) {
            e.target.closest('.skill-row').remove();
        }
    });

    //送信する前に、対象者の名前がない場合、確認するボタン
    function confirmTask(){
        if(!selectEl.value){
            // window.confirmのダイアログに、誰のパスワードを何にリセットするかを表示する
            const message = '依頼相手を設定していません。よろしいですか？';
            
            // OKなら true（送信実行）、キャンセルなら false（送信中止）を返す
            return window.confirm(message);
        }
    }
});
