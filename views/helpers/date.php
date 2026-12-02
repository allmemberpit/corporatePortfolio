<?php
function calcRemainingDays(string $limitDate): int{
    $tz = new DateTimeZone('Asia/Tokyo');
    $today = new DateTimeImmutable('today', $tz);
    $target = new DateTimeImmutable($limitDate, $tz);

    // %r で符号（-）、%a で総日数差を取得（例: 明日なら 1、今日なら 0、昨日なら -1）
    return (int)$today->diff($target)->format('%r%a');
}

function formatRemainingDaysLabel(string $limitDate): string
{
    $days = calcRemainingDays($limitDate);

    if ($days > 0) {
        return "残り {$days} 日";
    }
    if ($days === 0) {
        return '本日が期日';
    }
    return abs($days) . ' 日超過';
}