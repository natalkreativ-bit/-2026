const rates = [[7400,11000,16000,25000],[8800,12000,16500,26000],[10400,15300,20800,32500]];
const money = n => new Intl.NumberFormat('ru-RU').format(n) + ' ₽';
const $ = id => document.getElementById(id);
const flags = {
 mix:'Совмещение деятельности — 20–30% от тарифа в кратком прайсе, +30% в полном.',
 audit:'Обязательный аудит — +15% к тарифу.',
 grant:'Ведение гранта — 10% от бюджета гранта.',
 staff:'Штат до 3 сотрудников — +3 885 ₽ по краткому прайсу. Период доплаты уточняется.'
};
function update(){
 const m=+$('mode').value, o=+$('ops').value;
 const base=o===4?(m===2?15000:10000):o===5?null:rates[m][o];
 $('amount').textContent=base===null?'По согласованию':money(base);
 $('period').textContent=o===4?'За квартал · без р/с':o===5?'Тариф для этого объема в КП не указан':'В месяц · без зарплаты';
 const selected=[...document.querySelectorAll('input[type=checkbox]:checked')];
 $('notes').replaceChildren();
 const notes=selected.map(x=>flags[x.value]);
 if(!notes.length) notes.push('Особенности не выбраны. Проверьте наличие грантов, сотрудников и обязательного аудита.');
 notes.forEach(t=>{const li=document.createElement('li');li.textContent=t;$('notes').append(li)});
}
document.querySelectorAll('#calc select, #calc input').forEach(e=>e.addEventListener('change',update));
$('reset').onclick=()=>{document.querySelectorAll('#calc select').forEach(e=>e.selectedIndex=0);document.querySelectorAll('#calc input').forEach(e=>e.checked=false);update()};
$('save').onclick=()=>{
 const text=['НКО Стандарт — предварительный расчет','Режим: '+$('mode').selectedOptions[0].text,'Операции: '+$('ops').selectedOptions[0].text,$('amount').textContent+' · '+$('period').textContent,'Что уточнить:',...Array.from($('notes').children,e=>e.textContent),'Доплаты согласуются отдельно.'];
 const url=URL.createObjectURL(new Blob(['\uFEFF'+text.join('\n')],{type:'text/plain;charset=utf-8'}));
 const a=document.createElement('a');a.href=url;a.download='Расчет НКО Стандарт.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
};
const prices=[
 ['service','Аудитор-партнер','6 600 ₽ в месяце проверки'],['service','Ваш аудитор','14 500 ₽ в месяце проверки'],
 ['service','Работа с контрагентами и сверки','От 2 200 ₽ в месяц за контрагента'],
 ['service','Отчеты по просьбе клиента','От 990 ₽ за 30 минут'],
 ['service','Дополнительный р/с','1 800 ₽ за ведение счета'],['service','Онлайн-касса','3 600 ₽ за единицу'],
 ['service','Составление договора','8 000 ₽'],['service','Юридический анализ договора','3 000 ₽'],
 ['service','Письменные консультации по учету и налогам','От 1 800 ₽/час'],
 ['service','Подготовка документов для камеральной проверки','От 7 500 ₽'],
 ['service','Обязательный, инициативный и налоговый аудит','Договорная'],
 ['service','3-НДФЛ','5 000 ₽'],['service','Уточненная декларация','3 500 ₽ в зависимости от числа уточнений'],
 ['service','Первичная и внутренняя документация','По договоренности'],['service','Выезд для архивирования','По договоренности'],
 ['service','Ответы на требования органов и банка (более двух в год)','2 500 ₽/час'],
 ['service','Складской учет от 100 единиц','По договоренности'],['service','Отражение нестандартного договора','2 000 ₽ за договор'],
 ['factor','Совмещение деятельности','+30% к тарифу'],['factor','Ведение гранта','10% суммы гранта'],
 ['factor','Обязательный аудит','+15% к тарифу'],['factor','Подготовка к аудиту в январе–апреле, июле, октябре','+50% стоимости услуги'],
 ['factor','Валютные расчеты и ВЭД','+20–30%'],['factor','Недвижимость, авто на балансе','+10%'],['factor','Курсовые разницы','+10%'],
 ['factor','Срочные операции','От 50% стоимости операции'],['factor','Отсутствие документов более 2 месяцев','200 ₽/документ'],
 ['factor','Пристальное внимание налоговой или банка','От +15%'],['factor','Несвоевременная уплата налогов','От +10%'],
 ['staff','Каждый сотрудник сверх трех, кроме иностранцев','1 502 ₽'],['staff','Уволенный сотрудник до конца года','990 ₽'],
 ['staff','ГПХ с физлицом','990 ₽'],['staff','Расторжение ГПХ с физлицом','660 ₽'],
 ['staff','Прием иностранца: консультация','4 950 ₽'],['staff','Проверка документов иностранца','По договоренности'],
 ['staff','Изменение зарплаты или графика свыше раза в год','1 502 ₽'],
 ['staff','Отпуск свыше раза в год','594 ₽'],['staff','Больничный','6 930 ₽']
];
function renderPrices(){
 $('prices').replaceChildren();
 prices.filter(p=>$('category').value==='all'||p[0]===$('category').value).forEach(p=>{
  const row=document.createElement('div');row.className='price-row';
  const name=document.createElement('span'),cost=document.createElement('b');
  name.textContent=p[1];cost.textContent=p[2];row.append(name,cost);$('prices').append(row);
 });
}
$('category').onchange=renderPrices;update();renderPrices();

