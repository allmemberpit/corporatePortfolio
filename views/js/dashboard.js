window.addEventListener('DOMContentLoaded', () => {
    const reportBtn        = document.getElementById('reportBtn');
    const reportModal      = document.getElementById('reportModal');
    const postReport       = document.getElementById('postReport');
    const appBtn           = document.getElementById('appBtn');
    const appModal         = document.getElementById('appModal');
    const reportForm       = document.getElementById('report');
    //const closeAppModalBtn = document.querySelectorAll('.closeAppModalBtn');
   
    // 日報ボタンがクリックされたときの処理
    reportBtn.addEventListener('click', () => {
        reportModal.style.display = 'block';
        postReport.action = '/index.php?action=submitReport';
    });
    //申請書ボタンがクリックされたときの処理
    appBtn.addEventListener('click', () => {
        appModal.style.display = 'block';
    });
    // 日報修正ボタンがクリックされたときの処理
    document.querySelectorAll('.modifyReportBtn').forEach(button => {
        button.addEventListener('click', () => {
            reportModal.style.display = 'block';
            reportForm.value = button.dataset.content;
            postReport.action = `/index.php?action=modifyReport&id=${button.dataset.id}`;
        });
    });

    const typeList         = document.getElementById('typeList');
    // 申請書修正ボタンがクリックされたときの処理
    document.querySelectorAll('.modifyAppBtn').forEach(button => {
        button.addEventListener('click', () => {
            appModal.style.display = 'block';
            //reportForm.value = button.dataset.content;
            const content = JSON.parse(button.dataset.content);
            allClose();
            switch(content.category){
                case 1:
                    typeList.value = '休暇申請';
                    restAppModal(content);
                    break;
                case 2:
                    typeList.value = '出張申請';
                    tripAppModal(content);
                    break;
                case 4:
                    typeList.value = '定期申請';
                    regularAppModal(content);
                    break;
                //経費のみcategoryが経費精算のcategory になったため、その他になる
                default:
                    typeList.value = '経費精算';
                    expenseAppModal(content);
            }
            //申請書項目を操作されると新規になるので、ロック
            typeList.disabled = true;
        });
    });

    const cancelBtn        = document.getElementById('cancelBtn');
    cancelBtn.addEventListener('click', () => {
        // キャンセルボタンがクリックされたときの処理
        reportModal.style.display = 'none';
    });
    document.querySelectorAll('.closeAppModalBtn').forEach(button => {
        button.addEventListener('click', () => {
            // アプリケーション情報モーダルの閉じるボタンがクリックされたときの処理
            allClose();
            appModal.style.display = 'none';
            typeList.value = 'default';
        });
    });

    

    // 日報の種類を選択したときの処理
    typeList.addEventListener('change', () => {
        const selectedType = typeList.value;
        selectType(selectedType);
    });
   
    const restContainer    = document.getElementById('restContainer');
    const tripContainer    = document.getElementById('tripContainer');
    const expenseContainer = document.getElementById('expenseContainer');
    const regularContainer = document.getElementById('regularContainer');
    function selectType(type) {
        const today = new Date().toISOString().split('T')[0];
        allClose();
        switch (type) {
            case '休暇申請':
                restContainer.style.display = 'block';
                break;
            case '出張申請':
                // 開始日と終了日のデフォルトを本日に設定
                document.getElementById('startDate').value = today;
                document.getElementById('endDate').value = today;
                tripContainer.style.display = 'block';
                break;
            case '経費精算':
                document.getElementById('expenseDate').value = today;
                expenseContainer.style.display = 'block';
                break;
            case '定期申請':
                regularContainer.style.display = 'block';
                break;
        };
    }
    // すべての申請書コンテナを非表示にする関数
    function allClose() {
        restContainer.style.display = 'none';
        tripContainer.style.display = 'none';
        expenseContainer.style.display = 'none';
        regularContainer.style.display = 'none';

        restContainer.reset();
        tripContainer.reset();
        expenseContainer.reset();
        regularContainer.reset();
        
        restContainer.action    = `/index.php?action=submitRest`;
        tripContainer.action    = `/index.php?action=submitTrip`;
        expenseContainer.action = `/index.php?action=submitExpense`;
        regularContainer.action = `/index.php?action=submitRegular`;

        typeList.disabled = false;
    }

    //申請書修正ボタンが押されたときの処理。休暇
    function restAppModal(app){
       restContainer.style.display = 'block';
       document.querySelector(`input[name="leave_type"][value="${app.leave_type}"]`).checked = true;
       document.getElementById('targetDate').value = app.target_date;
       document.getElementById('reasonInput').value = app.reason;
       document.getElementById('leaveMemo').value = app.memo;
       restContainer.action = `/index.php?action=modifyRest&id=${app.application_id}`;
    }
    //申請書修正ボタンが押されたときの処理。出張
    function tripAppModal(app){
        tripContainer.style.display = 'block';
        document.getElementById('startDate').value   = app.start_date;
        document.getElementById('endDate').value     = app.end_date;
        document.getElementById('destination').value = app.destination;
        document.getElementById('tripPurpose').value = app.purpose;
        document.getElementById('estimatedCost').value = app.cost;
        document.querySelector(`input[name="has_lodging"][value="${app.lodging}"]`).checked = true
        document.getElementById('tripDetail').value = app.detail;
        tripContainer.action = `/index.php?action=modifyTrip&id=${app.application_id}`;
    }

    //申請書修正ボタンが押されたときの処理。経費
    function expenseAppModal(app){
        expenseContainer.style.display = 'block';
        document.getElementById('expenseDate').value = app.expense_date;
        document.getElementById('category').value = app.category;
        document.getElementById('payee').value = app.payee;
        document.getElementById('amount').value = app.amount;
        document.getElementById('expensePurpose').value = app.purpose;
        document.getElementById('expenseMemo').value = app.detail;
        expenseContainer.action = `/index.php?action=modifyExpense&id=${app.application_id}`;
    }
    //申請書修正ボタンが押されたときの処理。定期
    function regularAppModal(app){
        regularContainer.style.display = 'block';
        document.querySelector(`input[name="apply_type"][value="${app.apply_type}"]`).checked = true;
        document.getElementById('departure').value = app.departure;
        document.getElementById('regDestination').value = app.destination;
        document.getElementById('viaRoute').value = app.viaRoute;
        document.getElementById('period').value = app.period;
        document.getElementById('regStartDate').value = app.start_date;
        document.getElementById('passAmount').value = app.passAmount;
        regularContainer.action = `/index.php?action=modifyRegular&id=${app.application_id}`;
    }

    //datalistで一度値を選ぶと他の候補が選べなくなるので、それを阻止する処理
    document.querySelectorAll('input[list]').forEach(input => {
        // フォーカスが当たった（クリックされた）とき
        input.addEventListener('focus', function() {
            // 現在の値を一時保存しておく
            this.dataset.currentValue = this.value;
            // 値を一時的に空にして、すべての候補を強制的に表示させる
            this.value = '';
        });

        // フォーカスが外れた（別の場所をクリックした）とき
        input.addEventListener('blur', function() {
            // 何も選ばれず空のままフォーカスが外れた場合は、元の値を元に戻す
            if (this.value === '' && this.dataset.currentValue) {
                console.log('元の値に戻します:', this.dataset.currentValue);
                this.value = this.dataset.currentValue;
            }
        });
    });

    //パスワードモーダルの処理
    const changePw = document.getElementById('changePw');
    const pwModal  = document.getElementById('pwModal');
    const oldPw    = document.getElementById('oldPw');
    const newPw    = document.getElementById('newPw');
    const confPw   = document.getElementById('confPw');

    changePw.addEventListener('click', () => {
        pwModal.style.display = 'block';
    });

    newPw.addEventListener('change',()=>{
        //パスワードが元のパスワードと一緒の時の処理
        if(oldPw.value == newPw.value){
            npCaution.style.display = 'block';
            sumitBtn.disabled = true;
        }else{
            npCaution.style.display = 'none';
            if(confPw.value == newPw.value){
                sumitBtn.disabled = false;
            }
        }
    });
    confPw.addEventListener('change',()=>{
        //パスワードが元のパスワードと一緒の時の処理
        if(confPw.value == newPw.value){
            cpCaution.style.display = 'none';
            if(oldPw.value != newPw.value){
                sumitBtn.disabled = false;
            }
        }else{
            cpCaution.style.display = 'block';
            sumitBtn.disabled = true;
        }
    });
    // モーダルの背景（黒い部分）をクリックした時も閉じる
    window.addEventListener('click', (event) => {
        if (event.target === reportModal) {
            reportModal.style.display = 'none';
        }
        if (event.target === appModal) {
            allClose();
            appModal.style.display = 'none';
            typeList.value = 'default';
        }
        if(event.target === pwModal){
            pwModal.style.display = 'none';
        }
    });
    //タスクテーブルの行がクリックされたときの処理
    const taskTable = document.getElementById('taskTable');
    //if (!taskTable) return;

    function closeAllEditors(exceptRow = null) {
        taskTable.querySelectorAll('.taskRow').forEach(row => {
            if (row === exceptRow) return;
            const textEl = row.querySelector('.progress-text');
            const editorEl = row.querySelector('.progress-editor');
            if (textEl && editorEl) {
                editorEl.hidden = true;
                textEl.hidden = false;
            }
        });
    }

    taskTable.addEventListener('click', async (e) => {
        const row = e.target.closest('.taskRow');
        if (!row) return;

        const taskId = row.dataset.taskId;
        const textEl = row.querySelector('.progress-text');
        const editorEl = row.querySelector('.progress-editor');
        const rangeEl = row.querySelector('.progress-range');
        const numberEl = row.querySelector('.progress-number');
        

        // キャンセルボタン
        if (e.target.classList.contains('progress-cancel-btn')) {
            e.stopPropagation();
            console.log('キャンセルボタンがクリックされました。入力UIを閉じます。');
            const currentVal = Number(row.dataset.progress || 0);
            rangeEl.value = currentVal;
            numberEl.value = currentVal;
            editorEl.hidden = true;
            textEl.hidden = false;
            return;
        }

        // 保存ボタン
        if (e.target.classList.contains('progress-save-btn')) {
            e.stopPropagation();
            const newProgress = Math.max(0, Math.min(100, Number(numberEl.value || 0)));

            try {
                const res = await fetch('/index.php?action=updateTaskProgress', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        id: Number(taskId),
                        progress: newProgress
                    })
                });
                const data = await res.json();
                if (!res.ok || !data.ok) {
                    throw new Error(data.error || '更新に失敗しました');
                }

                row.dataset.progress = String(newProgress);
                textEl.textContent = `${newProgress}%`;
                editorEl.hidden = true;
                textEl.hidden = false;
            } catch (err) {
                console.error(err);
                alert('進捗の保存に失敗しました');
            }
            return;
        }

        // すでに編集中なら、入力欄内のクリックでは閉じない
        if (!editorEl.hidden) {
            return;
        }
        rangeEl.value = row.dataset.progress || 0;
        numberEl.value = row.dataset.progress || 0;
        // 他の行の編集UIを閉じて、この行の入力UIを開く
        closeAllEditors(row);
        if(editorEl.hidden){
            const currentVal = Number(row.dataset.progress || 0);
            rangeEl.value = currentVal;
            numberEl.value = currentVal;
            textEl.hidden = true;
            editorEl.hidden = false;
            numberEl.focus();
        }
        
    });

    // スライダーと数値入力を同期
    taskTable.addEventListener('input', (e) => {
        const row = e.target.closest('.taskRow');
        if (!row) return;
        const rangeEl = row.querySelector('.progress-range');
        const numberEl = row.querySelector('.progress-number');
        if (e.target.classList.contains('progress-range')) {
            numberEl.value = rangeEl.value;
        } else if (e.target.classList.contains('progress-number')) {
            rangeEl.value = numberEl.value;
        }
    });
});

    