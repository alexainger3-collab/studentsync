// AQA past papers. Questions are linked, not copied; the descriptions are our own words.
// Paper id: [question paper, mark scheme, insert (Economics Paper 3 only)], newest first.
const PAPERS = {
 "acc-1-JUN25": [
  "https://www.aqa.org.uk/files/2vT3LmcUzNO62qpl9HQcLn/00d131ed6a976336d8ef124ef1d8f4fb6fc2fbdf.pdf",
  "https://www.aqa.org.uk/files/fHDU1dLPgDwvQhfFoKc8O0/829bb5c12900633f1aca5dbc1b8e38ae34bb3792.pdf"
 ],
 "acc-2-JUN25": [
  "https://www.aqa.org.uk/files/2vT3LmcUzNO62qpl9HQi0D/00bd4f54c914b511b2c000113dd4f331f5a2b9ae.pdf",
  "https://www.aqa.org.uk/files/2vT3LmcUzNO62qpl9HQfc9/f8d36453601b3539fcee8721d79accbcd2467c97.pdf"
 ],
 "eco-1-JUN25": [
  "https://www.aqa.org.uk/files/cRIpdimsSKiybuSFvOtOKy/a40786d48720d1f884f70653dd7946c1c4b845c1.pdf",
  "https://www.aqa.org.uk/files/cRIpdimsSKiybuSFvOtLnQ/613c34d4564ecf2d84a65aad2d80d3cfde598de6.pdf"
 ],
 "eco-2-JUN25": [
  "https://www.aqa.org.uk/files/2vT3LmcUzNO62qpl9HW1FN/63778af6fbdbc05239405f5fc90ba04ff3af75c2.pdf",
  "https://www.aqa.org.uk/files/cRIpdimsSKiybuSFvOtQIi/e5d6635794f004f446b641931c380a5390f2ff0e.pdf"
 ],
 "eco-3-JUN25": [
  "https://www.aqa.org.uk/files/fHDU1dLPgDwvQhfFoKeqIA/17a274f98ef6fb52422b9908297d7f637b83a7a6.pdf",
  "https://www.aqa.org.uk/files/cRIpdimsSKiybuSFvOtY2W/d7f44506e5ab418d282af0fd12e26899061e976e.pdf",
  "https://www.aqa.org.uk/files/cRIpdimsSKiybuSFvOtXAo/e8bc28f358fbfa5140d6900eafaa2ca067099744.pdf"
 ],
 "fm-1-JUN24": [
  "https://cdn.sanity.io/files/p28bar15/green/a2491c498f6b0c6db303407fec53df1c6695a1da.pdf",
  "https://cdn.sanity.io/files/p28bar15/green/faa8f197bc86ccfd75b4aeb646a0bf1e123bd931.pdf"
 ],
 "fm-2-JUN24": [
  "https://cdn.sanity.io/files/p28bar15/green/c5318abc2bca306e3881a53e96675b61f51d76c5.pdf",
  "https://cdn.sanity.io/files/p28bar15/green/9c2c78c69de4af9ca6dfed66a859c370f8af1fc5.pdf"
 ],
 "fm-3M-JUN24": [
  "https://cdn.sanity.io/files/p28bar15/green/cac943480a0023b932d04e9f745901ef1243d3db.pdf",
  "https://cdn.sanity.io/files/p28bar15/green/9135e7c41c4a74babf344b78675105d4924f6919.pdf"
 ],
 "fm-3S-JUN24": [
  "https://cdn.sanity.io/files/p28bar15/green/bb34c329d1ed51fada84672f0e2db56d75df447a.pdf",
  "https://cdn.sanity.io/files/p28bar15/green/6da6cb071912f2ad9459fabe6bf625f251e0f04d.pdf"
 ],
 "acc-1-JUN24": [
  "https://cdn.sanity.io/files/p28bar15/green/16ce0cdfbbe0fc72ed5b4d1937ea84348b91b7a7.pdf",
  "https://cdn.sanity.io/files/p28bar15/green/f7fe8a090137dd400172a5cf161a6e8205d55c3a.pdf"
 ],
 "acc-2-JUN24": [
  "https://cdn.sanity.io/files/p28bar15/green/9edc5ce8d85e5242c36085a986e057107d36edd6.pdf",
  "https://cdn.sanity.io/files/p28bar15/green/90eb9d1f15faf64dbf82920ced8de01bb6360f89.pdf"
 ],
 "eco-1-JUN24": [
  "https://cdn.sanity.io/files/p28bar15/green/fb8f8569ecd935be35c860bfafe66116fd87eaea.pdf",
  "https://cdn.sanity.io/files/p28bar15/green/1b511358e6b5e2bb3211200e6e2d72c9fb99a8c9.pdf"
 ],
 "eco-2-JUN24": [
  "https://cdn.sanity.io/files/p28bar15/green/47f4784aa85249713c7a894eddd06e69bbf948ab.pdf",
  "https://cdn.sanity.io/files/p28bar15/green/d9848a2c1ebe7d0f6e535b66c11771dfd3de0cef.pdf"
 ],
 "eco-3-JUN24": [
  "https://cdn.sanity.io/files/p28bar15/green/a26007db4dba06ad9f8761c430119ba9446ba739.pdf",
  "https://cdn.sanity.io/files/p28bar15/green/e2e0e647cf65e71d6b8ab2a9a6e8df3f0a41d31a.pdf",
  "https://cdn.sanity.io/files/p28bar15/green/e332d2a4f07d1d5fbc4f6149afa7508d7869a8cf.pdf"
 ],
 "fm-1-JUN23": [
  "https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2023/june/AQA-73671-QP-JUN23.PDF",
  "https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2023/june/AQA-73671-MS-JUN23.PDF"
 ],
 "fm-2-JUN23": [
  "https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2023/june/AQA-73672-QP-JUN23.PDF",
  "https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2023/june/AQA-73672-MS-JUN23.PDF"
 ],
 "fm-3M-JUN23": [
  "https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2023/june/AQA-73673M-QP-JUN23.PDF",
  "https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2023/june/AQA-73673M-MS-JUN23.PDF"
 ],
 "fm-3S-JUN23": [
  "https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2023/june/AQA-73673S-QP-JUN23.PDF",
  "https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2023/june/AQA-73673S-MS-JUN23.PDF"
 ],
 "acc-1-JUN23": [
  "https://cdn.sanity.io/files/p28bar15/green/d4992f28f25ae952e195efd30589392334650c72.pdf",
  "https://cdn.sanity.io/files/p28bar15/green/c82382a60820621906e95b0374341a2ca631c7e8.pdf"
 ],
 "acc-2-JUN23": [
  "https://cdn.sanity.io/files/p28bar15/green/ccf84902fb4112649999812021b2548d0dc98a83.pdf",
  "https://cdn.sanity.io/files/p28bar15/green/522da78e1d731a3eac30b1b17a40f294ba2ea594.pdf"
 ],
 "eco-1-JUN23": [
  "https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2023/june/AQA-71361-QP-JUN23.PDF",
  "https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2023/june/AQA-71361-MS-JUN23.PDF"
 ],
 "eco-2-JUN23": [
  "https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2023/june/AQA-71362-QP-JUN23.PDF",
  "https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2023/june/AQA-71362-MS-JUN23.PDF"
 ],
 "eco-3-JUN23": [
  "https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2023/june/AQA-71363-QP-JUN23.PDF",
  "https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2023/june/AQA-71363-MS-JUN23.PDF",
  "https://cdn.sanity.io/files/p28bar15/green/042dd5ebd247dcdf20df551b48ab206c6512a30f.pdf"
 ],
 "fm-1-JUN22": [
  "https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2022/june/AQA-73671-QP-JUN22.PDF",
  "https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2022/june/AQA-73671-MS-JUN22.PDF"
 ],
 "fm-2-JUN22": [
  "https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2022/june/AQA-73672-QP-JUN22.PDF",
  "https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2022/june/AQA-73672-MS-JUN22%20.PDF"
 ],
 "fm-3M-JUN22": [
  "https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2022/june/AQA-73673M-QP-JUN22.PDF",
  "https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2022/june/AQA-73673M-MS-JUN22.PDF"
 ],
 "fm-3S-JUN22": [
  "https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2022/june/AQA-73673S-QP-JUN22.PDF",
  "https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2022/june/AQA-73673S-MS-JUN22.PDF"
 ],
 "acc-1-JUN22": [
  "https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2022/june/AQA-71271-QP-JUN22.PDF",
  "https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2022/june/AQA-71271-MS-JUN22.PDF"
 ],
 "acc-2-JUN22": [
  "https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2022/june/AQA-71272-QP-JUN22.PDF",
  "https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2022/june/AQA-71272-MS-JUN22.PDF"
 ],
 "eco-1-JUN22": [
  "https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2022/june/AQA-71361-QP-JUN22.PDF",
  "https://cdn.sanity.io/files/p28bar15/green/ef9d807fdd9e827f7567fb2605f604e1a8b150b8.pdf"
 ],
 "eco-2-JUN22": [
  "https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2022/june/AQA-71362-QP-JUN22-CR.PDF",
  "https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2022/june/AQA-71362-MS-JUN22.PDF"
 ],
 "eco-3-JUN22": [
  "https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2022/june/AQA-71363-QP-JUN22.PDF",
  "https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2022/june/AQA-71363-MS-JUN22.PDF",
  "https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2022/june/AQA-71363-INS-JUN22.PDF"
 ],
 "fm-1-NOV21": [
  "https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2021/november/AQA-73671-QP-NOV21.PDF",
  "https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2021/november/AQA-73671-MS-NOV21.PDF"
 ],
 "fm-2-NOV21": [
  "https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2021/november/AQA-73672-QP-NOV21.PDF",
  "https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2021/november/AQA-73672-MS-NOV21.PDF"
 ],
 "fm-3M-NOV21": [
  "https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2021/november/AQA-73673M-QP-NOV21.PDF",
  "https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2021/november/AQA-73673M-MS-NOV21.PDF"
 ],
 "fm-3S-NOV21": [
  "https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2021/november/AQA-73673S-QP-NOV21.PDF",
  "https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2021/november/AQA-73673S-MS-NOV21.PDF"
 ],
 "acc-1-NOV21": [
  "https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2021/november/AQA-71271-QP-NOV21.PDF",
  "https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2021/november/AQA-71271-MS-NOV21.PDF"
 ],
 "acc-2-NOV21": [
  "https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2021/november/AQA-71272-QP-NOV21.PDF",
  "https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2021/november/AQA-71272-MS-NOV21.PDF"
 ],
 "eco-1-NOV21": [
  "https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2021/november/AQA-71361-QP-NOV21.PDF",
  "https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2021/november/AQA-71361-MS-NOV21.PDF"
 ],
 "eco-2-NOV21": [
  "https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2021/november/AQA-71362-QP-NOV21.PDF",
  "https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2021/november/AQA-71362-MS-NOV21.PDF"
 ],
 "eco-3-NOV21": [
  "https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2021/november/AQA-71363-QP-NOV21.PDF",
  "https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2021/november/AQA-71363-MS-NOV21.PDF",
  "https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2021/november/AQA-71363-INS-NOV21.PDF"
 ],
 "fm-1-NOV20": [
  "https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2020/november/AQA-73671-QP-NOV20.PDF",
  "https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2020/november/AQA-73671-W-MS-NOV20.PDF"
 ],
 "fm-2-NOV20": [
  "https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2020/november/AQA-73672-QP-NOV20.PDF",
  "https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2020/november/AQA-73672-W-MS-NOV20.PDF"
 ],
 "fm-3M-NOV20": [
  "https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2020/november/AQA-73673M-QP-NOV20.PDF",
  "https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2020/november/AQA-73673M-W-MS-NOV20.PDF"
 ],
 "fm-3S-NOV20": [
  "https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2020/november/AQA-73673S-QP-NOV20.PDF",
  "https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2020/november/AQA-73673S-W-MS-NOV20.PDF"
 ],
 "acc-1-NOV20": [
  "https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2020/november/AQA-71271-QP-NOV20.PDF",
  "https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2020/november/AQA-71271-W-MS-NOV20.PDF"
 ],
 "acc-2-NOV20": [
  "https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2020/november/AQA-71272-QP-NOV20.PDF",
  "https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2020/november/AQA-71272-W-MS-NOV20.PDF"
 ],
 "eco-1-NOV20": [
  "https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2020/november/AQA-71361-QP-NOV20.PDF",
  "https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2020/november/AQA-71361-W-MS-NOV20.PDF"
 ],
 "eco-2-NOV20": [
  "https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2020/november/AQA-71362-QP-NOV20.PDF",
  "https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2020/november/AQA-71362-W-MS-NOV20.PDF"
 ],
 "eco-3-NOV20": [
  "https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2020/november/AQA-71363-QP-NOV20.PDF",
  "https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2020/november/AQA-71363-W-MS-NOV20.PDF",
  "https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2020/november/AQA-71363-INS-NOV20-CR.PDF"
 ],
 "fm-1-JUN19": [
  "https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2019/june/AQA-73671-QP-JUN19.PDF",
  "https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2019/june/AQA-73671-W-MS-JUN19.PDF"
 ],
 "fm-2-JUN19": [
  "https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2019/june/AQA-73672-QP-JUN19.PDF",
  "https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2019/june/AQA-73672-W-MS-JUN19.PDF"
 ],
 "fm-3M-JUN19": [
  "https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2019/june/AQA-73673M-QP-JUN19.PDF",
  "https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2019/june/AQA-73673M-W-MS-JUN19.PDF"
 ],
 "fm-3S-JUN19": [
  "https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2019/june/AQA-73673S-QP-JUN19.PDF",
  "https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2019/june/AQA-73673S-W-MS-JUN19.PDF"
 ]
};

// Exam-technique subtopics are practised on whole papers.
const WHOLE = {"acc-x-a":["acc-1-JUN25","acc-2-JUN25","acc-1-JUN24","acc-2-JUN24","acc-1-JUN23","acc-2-JUN23","acc-1-JUN22","acc-2-JUN22","acc-1-NOV21","acc-2-NOV21","acc-1-NOV20","acc-2-NOV20"],"acc-x-b":["acc-1-JUN25","acc-2-JUN25","acc-1-JUN24","acc-2-JUN24","acc-1-JUN23","acc-2-JUN23","acc-1-JUN22","acc-2-JUN22","acc-1-NOV21","acc-2-NOV21","acc-1-NOV20","acc-2-NOV20"],"acc-x-t":["acc-1-JUN25","acc-2-JUN25","acc-1-JUN24","acc-2-JUN24","acc-1-JUN23","acc-2-JUN23","acc-1-JUN22","acc-2-JUN22","acc-1-NOV21","acc-2-NOV21","acc-1-NOV20","acc-2-NOV20"],"eco-x-dr":["eco-1-JUN25","eco-2-JUN25","eco-1-JUN24","eco-2-JUN24","eco-1-JUN23","eco-2-JUN23","eco-1-JUN22","eco-2-JUN22","eco-1-NOV21","eco-2-NOV21","eco-1-NOV20","eco-2-NOV20"],"eco-x-es":["eco-1-JUN25","eco-2-JUN25","eco-1-JUN24","eco-2-JUN24","eco-1-JUN23","eco-2-JUN23","eco-1-JUN22","eco-2-JUN22","eco-1-NOV21","eco-2-NOV21","eco-1-NOV20","eco-2-NOV20"],"eco-x-ev":["eco-1-JUN25","eco-2-JUN25","eco-1-JUN24","eco-2-JUN24","eco-1-JUN23","eco-2-JUN23","eco-1-JUN22","eco-2-JUN22","eco-1-NOV21","eco-2-NOV21","eco-1-NOV20","eco-2-NOV20"],"eco-x-mcq":["eco-3-JUN25","eco-3-JUN24","eco-3-JUN23","eco-3-JUN22","eco-3-NOV21","eco-3-NOV20"]};

// "#paper id", then one line per question: number;PDF page;marks;subtopic keys;what it asks
const QUESTIONS = `#acc-1-JUN25
01;2;1;3.3b;What goes in the purchases journal
02;2;1;f-gpm;Gross profit margin formula
03;3;1;3.5b;Concept for when to record revenue
04;3;1;f-trd;Trade receivable days formula
05;3;1;f-gear,3.2b;Which finance raises gearing
06;4;1;3.4g;Effect of mixing up carriage inwards and outwards
07;4;1;f-err,f-prr;Find expenses from the expenses ratio
08;4;1;3.6c;Change in the provision for doubtful debts
09;5;1;3.6a;Rental income with amounts in advance and owing
10;5;1;3.4f;Opening balance on a suspense account
11;6;6;3.3d;Two reasons a new business might give trade discount
12;8;7;3.6b,3.3h,f-sl,f-rb;Non-current assets section after a purchase and a sale
13;10;7;3.4c,3.3c;Sales ledger control account and sales account
14.1;12;14;3.7a;Limited company income statement with adjustments
14.2;15;6;3.17c;How useful the income statement is to employees
15.1;16;6;3.15f,3.15d,3.15b;Capital accounts when a partner leaves
15.2;18;8;3.15a,3.15c;Appropriation account split into two periods
15.3;21;6;3.15c;Was a formal partnership agreement worth it
16;22;25;3.17d,3.1c,3.1a,x-c;Keep the records as they are, or hire a bookkeeper or accountant
17;28;25;3.17a,3.17e,f-pe,x-c;Should Aisha sell her energy company shares
#acc-2-JUN25
01;2;1;f-pe;Price/earnings ratio formula
02;3;1;3.10a;What type of cost a manager's salary is
03;3;1;3.3d,3.3c;Double entry for discount received
04;4;1;f-spv,3.11d;Sales price variance
05;4;1;3.3e;Double entry to write off a debt
06;5;1;f-dy;Dividend yield formula
07;5;1;3.13d,3.13b;Benefit of the payback method
08;6;1;3.9b;January receipts from customers with a discount
09;6;1;3.9c;Material purchases budget
10;7;1;3.6a;Insurance with amounts owed and prepaid
11;7;3;3.18c,3.18b;One role of the Financial Reporting Council
12;8;9;3.10d,f-cpu;Garage doors: contribution if made or bought in
13;10;8;3.13a;Turn project cash flows into yearly profit
14.1;12;4;3.9c;Sales revenue budget for a new toy
14.2–14.3;13;10;3.9c;Production budget and the shortfall
14.4;14;6;3.9c,3.9a;How useful the production budget is
15.1;16;8;3.12c;Weekly cost with activity-based costing
15.2;18;1;3.12d;Selling price with activity-based costing
15.3;18;5;3.12b,3.12d,f-oar;Selling price with absorption costing
15.4;19;6;3.12e;Should the company use absorption costing
16;20;25;3.13d,3.17e,x-c;Which solar panels to buy
17;26;25;3.10d,3.10f,3.8b,x-c;Should a screen maker accept one huge contract
#eco-1-JUN25
1;3;2;x-qs;Change in India's share of rice exports
2;3;4;3.1.3.5,3.1.3.3;Data on an export ban and the world price
3;3;9;3.1.3.2a,3.1.3.5;Diagram: export ban when demand is inelastic
4;3;25;3.1.8.9;Is a maximum price the best way to keep rice affordable
5;5;2;x-qs;Median storm overflow hours
6;5;4;f-real;Data on water bills rising in real terms
7;5;9;3.1.4.5,3.1.5.6;Diagram: large minimum efficient scale and monopoly power
8;5;25;3.1.8.8;Tougher regulation or public ownership for water
9;6;15;3.1.8.3;Private, public and quasi-public goods
10;6;25;3.1.5.5a,3.1.5.5b;Do oligopolies serve society well
11;6;15;3.1.4.8,3.1.4.1;How technology affects productivity and costs
12;6;25;3.1.5.2;Is maximising profit the main aim of firms
13;7;15;3.1.6.1;What determines a firm's demand for labour
14;7;25;3.1.6.6;Does a minimum wage improve welfare
#eco-2-JUN25
1;3;2;x-qs,f-pct;Change in the value of the krone
2;3;4;3.2.6.4;Data on Singapore's managed exchange rate
3;3;9;3.2.6.4,3.2.3.3;Diagram: a stronger currency and lower inflation
4;3;25;3.2.6.4;Managed or floating exchange rate
5;5;2;x-qs,f-pct;Growth in GDP for Japan and the USA
6;5;4;3.2.6.5,3.2.1.4;Data on Ethiopia's development
7;5;9;3.2.6.1,3.2.3.2;Diagram: foreign investment and employment
8;5;25;3.2.6.1,3.2.6.5;Does BRICS+ growth harm the G7
9;6;15;3.2.5.1;Why the national debt may rise as a share of GDP
10;6;25;3.2.5.1;Direct or indirect taxes to pay for spending
11;6;15;3.2.5.2,3.2.3.3;Supply-side policies and low inflation
12;6;25;3.2.3.3,3.2.1.1;Is low inflation always beneficial
13;7;15;3.2.1.4;Limits of comparing living standards with national income
14;7;25;3.2.6.5;Are interventionist strategies best for development
#eco-3-JUN25
1;2;1;3.1.2.4;What mandated choice means
2;3;1;3.1.1.5,3.1.1.4;Opportunity cost of more public output
3;4;1;3.1.1.1;How economic theories are built
4;5;1;3.2.2.5,3.2.2.2;Diagram for a cut in an indirect tax
5;6;1;3.2.3.2;Cause of frictional unemployment
6;6;1;3.2.5.1,3.1.8.9;Tax change meant to alter behaviour
7;7;1;3.1.4.3,3.1.4.5;Returns to scale from a table
8;8;1;f-prof,3.1.4.7;Work out abnormal profit
9;9;1;3.1.3.6;Composite demand for land
10;10;1;3.2.2.3;How the accelerator works
11;10;1;3.2.3.1,3.2.3.2;Find the recession from unemployment data
12;11;1;3.2.6.5;Compare Human Development Index data
13;12;1;f-pes,3.1.3.4;Elasticity along a supply curve
14;13;1;3.1.3.5;Disequilibrium in the rental market
15;14;1;3.1.5.2;How separate ownership can harm performance
16;15;1;3.2.3.3,3.2.1.3;Inflation and unemployment each quarter
17;16;1;3.2.4.1;Broad and narrow money
18;16;1;3.2.4.4;Compare two banks' safety ratios
19;17;1;3.1.5.3,3.1.5.10;Efficiency as firms enter the market
20;18;1;3.1.5.7,3.1.5.11;Price discrimination on trains
21;19;1;x-qs,f-pct;Fall in union membership
22;20;1;3.1.6.7;Best example of wage discrimination
23;20;1;3.1.7.2;Why people stay in relative poverty
24;21;1;3.2.6.2;Comparative advantage from two PPFs
25;22;1;3.2.6.2;Import spending after a tariff
26;23;1;3.2.5.2,3.2.6.3;Supply-side policy that helps the trade balance
27;23;1;3.1.8.7;Which statement on UK competition policy is right
28;24;1;3.1.8.9;Fewer pollution permits
29;24;1;3.2.3.3;Consequence of inflation
30;25;1;f-gdppc;Average GDP per person
31;26;10;x-cs,3.2.1.2;UK car industry: has its contribution fallen
32;30;15;x-cs,3.2.6.3;UK car industry: what affects trade in vehicles
33;34;25;x-cs,3.1.8.9,3.2.5.2;UK car industry: should battery factories be subsidised
#fm-1-JUN24
1;2;1;D1;Read αβ + βγ + γα from a cubic
2;2;1;B9;Which power of e^(iθ) is real
3;3;1;E3;Mean value of a function
4;3;1;E9;Limit of x² ln x
5;4;5;F5,F2;Normal vector and Cartesian equation of a plane
6;6;4;A1a;Induction proof for a sequence
7;8;5;B3,B2;Simultaneous equations in z and w
8;9;4;D15;Tangent to an ellipse
9(a);10;4;H4;Prove the log form of arsinh x
9(b);11;4;H6;Solve a hyperbolic equation
10;12;6;B6;Multiply in modulus–argument form to get exact tan 5π/12
11;13;5;E5,E6;Differentiate x² arctan x, then use it to integrate
12(a);14;4;F3,C3b;Transform a line, then find an angle
12(b);15;6;F6b;Shortest distance between two lines
13;16;9;B8a;cos 3θ and sin 3θ by de Moivre, then cot 3θ
14;18;7;I1,I2;Integrating factor involving tanh x
15;20;5;E7;Arc length
16;22;9;G3;Area inside r = 2 + tan θ
17;24;7;H5;Integrate with a cosh substitution
18;26;12;I10,I11,I8,I3;Ball on elastic strings moving through oil
#fm-2-JUN24
1;2;1;F4;Unknown in a scalar product equal to zero
2;2;1;I7;Greatest speed in simple harmonic motion
3;3;1;H1;Range of sech x
4;3;1;B3;Factor of a quartic that has 5i as a root
5;4;3;D3;Write a series in Σ notation and sum it
6;5;3;D2;New equation with roots three times as big
7;6;4;C1;When two matrices commute
8;7;4;F5;Algebra of the vector product
9;8;4;J3;Improved Euler method
10;10;4;C4;Show there are no invariant lines
11;11;3;B3;How many real roots a polynomial can have
12;12;5;C3a,C6;Find a point from its image after two transformations
13;14;8;D4;Method of differences
14;16;10;C6,C7;Inverse matrix, then solve three equations
15;18;7;D10;Modulus equations and inequalities
16(a);20;2;D12;Asymptotes of a rational function
16(b);20;7;E2;Volume of revolution
17;22;9;B7;Loci on an Argand diagram
18;25;4;D6;Series expansion of (1 + sin θ)^¼
19;26;10;I5,I4,I6;Second-order differential equation with conditions
20;28;9;E8;Reduction formula for cosⁿx
#fm-3M-JUN24
1;2;1;MD4;Velocity from a circular position vector
2;2;1;MB4;Impulse of a force that depends on time
3;3;1;MD5;Pick the right equation for a conical pendulum
4;4;5;MD3,MD2,MD1;Acceleration, tension and rev/min for a horizontal circle
5;5;4;MA1,MA2;Air resistance formula: find the powers
6;6;10;MC6,MC2,MC4;Particle on an elastic string moving vertically
7;8;10;MB2,MB3;Sphere hits a wall at an angle: speed, direction, impulse
8(a)–(b);10;6;ME4;Centre of mass of a cone does not depend on k
8(c);11;4;ME5;When a cone slides before it topples
9;12;8;MD6,MB3;Struck sphere on a string until the string goes slack
#fm-3S-JUN24
1;2;1;SB3;Standard deviation of a Poisson variable
2;2;1;SF2;Exponential probability
3;3;1;SD3,SD6;Median from a cdf
4;4;6;SB5;Volcanic eruptions: test a Poisson mean
5;5;5;SD4;Mean from an exponential-type pdf
6;6;9;SG1;Retirement ages: t-test
7;8;4;SA6,SA5;Variance of a uniform variable and a linear version of it
8;9;5;SA1,SA4;Conditional probability using E(X)
9;10;11;SE1,SE2;Shop ratings: fill in the table and test for association
10(a);12;3;SH2;Shark teeth: 91% interval from a large sample
10(b);13;4;SH3,SC2;Use the interval to test, then find the power
#acc-1-JUN24
01;2;1;3.3i;Which items are debits in an income statement
02;2;1;3.7b;What does not go in a statement of changes in equity
03;3;1;3.5b,3.6d;Concept behind recording drawings
04;3;1;f-gear;Capital gearing formula
05;4;1;3.4c;Closing balance on a sales ledger control account
06;4;1;3.4g,3.3f;Effect of treating an asset as an expense
07;5;1;3.15c;What applies when there is no partnership agreement
08;5;1;3.17d;What is not an advantage of a computerised system
09;6;1;3.15d;Journal entry for goodwill when partners change
10;7;1;3.16e,3.7c;Share capital and premium after a rights issue
11;8;3;3.3e,3.6c;Effect of writing off a customer's debt
12;10;11;3.4f,3.4g;Journal entries to fix errors, then the new profit
13;12;6;3.3g,3.5c;Inventory account with damaged items
14.1;14;14;3.16b;Full statement of cash flows for a limited company
14.2;17;6;3.2b;Should a debenture be used to repay a loan
15.1;18;14;3.14c,3.6e,3.14b,f-itt;Statement of financial position from incomplete records
15.2;21;6;3.8b,f-trd;Should the credit period be shortened
16;22;25;3.2a,3.17e,x-c;New restaurant: sole trader or limited company
17;28;25;3.18a,3.18d,x-c;Overstated stock and sales: ethical concerns
#acc-2-JUN24
01;2;1;3.3b;Book for buying stock on credit
02;2;1;3.6c;Effect of a recovered debt
03;3;1;3.2a;Advantage of being a sole trader
04;3;1;3.10a;What type of cost royalties are
05;3;1;3.18a;What is not an ethical principle
06;4;1;3.12d;Selling price from total cost plus mark-up
07;4;1;f-dc;Dividend cover formula
08;5;1;f-mos;Margin of safety in units
09;5;1;f-itt;Inventory turnover formula
10;6;1;3.9c;Production budget with a full warehouse
11;7;6;3.9a;Two benefits of incremental budgeting
12;8;10;3.9d;Budgeted trading section after price and supplier changes
13;10;4;3.9c;Labour budget with overtime
14.1;12;10;3.11b,3.11c,f-mpv,f-muv,f-lrv,f-lev;Four material and labour variances
14.2;13;4;3.11e;Reconcile budgeted cost with actual cost
14.3;14;6;3.11e;Are the variances linked
15.1;16;10;3.13c,3.13a,f-npv;NPV of a technology upgrade
15.2;18;4;3.13b,f-pb;Payback with and without extra cost
15.3;19;6;3.13d;Should payback and NPV decide alone
16;20;25;3.12e,3.12d,3.10d,x-c;Earrings: marginal or absorption costing to set the price
17;26;25;3.17b,3.8b,3.17e,x-c;T-shirts: which supplier to choose
#eco-1-JUN24
1;3;2;x-qs,f-real,f-pct;Real change in student rents
2;3;4;3.1.3.5;Data showing accommodation has not kept up with demand
3;3;9;3.1.3.4,3.1.3.5;Diagram: more students with inelastic supply
4;3;25;3.1.8.9,3.1.8.10;Policies for the student housing market
5;5;2;x-qs;Average union membership in two sectors
6;5;4;3.1.6.3;Data on public and private sector living standards
7;5;9;3.1.6.3;Diagram: a labour shortage in a competitive market
8;5;25;3.1.6.5,3.1.6.4;Do trade unions make labour markets work better
9;6;15;3.1.2.2,3.1.8.6;Poor information in the market for food
10;6;25;3.1.2.4,3.1.8.5;Are nudges the best way to cut unhealthy eating
11;6;15;3.1.5.11,3.1.5.5a;Surplus when a few firms come to dominate
12;6;25;3.1.5.7;Does price discrimination harm consumers
13;7;15;3.1.4.5,3.1.4.4;Scale and average costs, with examples
14;7;25;3.1.8.8;Should energy be brought back into public ownership
#eco-2-JUN24
1;3;2;x-qs;Ratio of UK output per hour to Hungary's
2;3;4;3.2.1.4;Data linking productivity and living standards
3;3;9;3.2.6.4,3.2.3.3;Diagram: a weaker pound and inflation
4;3;25;3.2.5.2,3.2.1.4;Should raising productivity be a priority
5;5;2;x-qs,f-pct,f-gdppc;Change in Vietnam's GDP per person
6;5;4;3.2.1.2;Data comparing Southeast Asian economies
7;5;9;3.2.5.1,3.2.3.1;Diagram: low corporation tax and growth
8;5;25;3.2.6.1,3.2.6.5;Would less globalisation harm developing economies
9;6;15;3.2.3.1;Why a country may enter a recession
10;6;25;3.2.4.1,3.2.4.3,3.2.3.3;Is a bigger money supply always damaging
11;6;15;3.2.3.2,3.2.3.4;What determines the natural rate of unemployment
12;6;25;3.2.3.2,3.2.3.4;Are high employment levels always beneficial
13;7;15;3.2.2.4,3.2.2.3,f-mult;The multiplier and the accelerator
14;7;25;3.2.5.1;Is raising taxes the best way to cut a deficit
#eco-3-JUN24
1;2;1;3.1.1.4,3.1.1.2;What follows from the economic problem
2;2;1;3.1.2.2;Asymmetric information when hiring
3;3;1;3.1.1.5;Movement on a PPF for two types of car
4;3;1;f-yed,3.1.3.2b;Spending changes from income elasticity
5;4;1;3.1.7.1,3.1.7.3;How benefits and taxes redistribute income
6;5;1;x-qs,3.2.6.3;Median balance of trade
7;5;1;3.2.2.1;Spot the injection
8;6;1;3.1.2.1;Read a total utility graph
9;7;1;3.2.5.2;Effects of supply-side policies
10;7;1;3.1.3.6;How two goods are related
11;8;1;3.1.5.4;Monopolistic competition in the long run
12;9;1;3.1.5.5a;Why oligopoly prices can be stable
13;9;1;f-rev,3.1.4.6;Marginal revenue of the 12th shirt
14;10;1;3.1.8.10;Illegal dumping after a landfill tax
15;10;1;3.2.4.1;Function of money during deflation
16;11;1;3.2.3.1,3.2.3.3;Year with the most inflationary pressure
17;12;1;3.2.5.1;Compare three taxes
18;13;1;3.1.4.4,3.1.4.3;Why short-run average cost changes
19;14;1;3.2.5.1;National debt against GDP
20;14;1;3.1.5.10;Condition for productive efficiency
21;15;1;3.1.6.1;How many workers a firm should hire
22;16;1;3.1.6.3;What raises a competitive wage
23;17;1;3.2.2.6;What shifts long-run aggregate supply
24;18;1;3.2.4.2,3.2.4.4;Bank liquidity against profitability
25;18;1;3.2.6.2;Effect of joining a customs union
26;18;1;3.2.6.4;How a floating rate corrects a trade imbalance
27;19;1;3.2.1.3,f-pct;Read an index of exports
28;20;1;3.2.3.3;Spot the year of disinflation
29;20;1;3.2.6.5;Market-based strategy for development
30;21;1;3.1.6.5;Unemployment after a union pay rise
31;22;10;x-cs,3.1.7.1;UK regions: are people better off in the South East
32;26;15;x-cs,3.2.5.2;UK regions: how infrastructure could help
33;30;25;x-cs,3.1.7.3,3.2.5.2;UK regions: should government reduce the gap
#fm-1-JUN23
1;2;1;H1;How many solutions tanh x = cosh x has, from graphs
2;2;1;B7;Match a circle locus to its equation
3;3;1;C4;Invariant point of a transformation
4;3;1;I8,I6;General solution for heavy damping
5;4;6;D4;Method of differences
6;6;11;C10,C11;Eigenvalues, eigenvectors and UDU⁻¹
7;8;5;D10;Inequality with the modulus of a sine function
8;9;5;J1;Simpson's rule
9(a);10;4;F5;Area of a triangle with the vector product
9(b);11;2;F2;Equation of a plane
9(c);11;3;F6b;Shortest distance to a plane
10;12;12;C6,C7;Inverse matrix in terms of c, then solve three equations
11;14;7;D8,D16;Cubic inequality, then a transformed graph
12;16;6;H6,H7;Prove and use the tanh 2x identity
13;17;5;D7;Limit using l'Hôpital's rule
14;18;10;G1,D15,D16;Polar curve that turns out to be an ellipse
15;20;9;I5,I4,I6;General solution with a mixed right-hand side
16;22;11;E7;Surface area of revolution from parametric equations
#fm-2-JUN23
1;2;1;H2;Differentiate sin x + sinh x twice
2;2;1;E9;Which limit is not zero
3;3;1;C9;Which determinant has a different value
4;3;1;H3;Domain of arcosh(x − 3)
5;4;5;D15,D16;Hyperbola asymptotes after a matrix transformation
6;5;5;B9,B11;Equilateral triangle on an Argand diagram
7;6;3;D3;Sum of cubes
8;7;6;C6;Transpose and inverse of a matrix
9;8;7;B2,B5;Exact value of cos 7π/12 from complex numbers
10;10;8;B7;Shade a region and find the greatest |z|
11(a);12;2;F1;Cartesian equation of a line through two points
11(b);12;7;F4,F6a;Are two lines perpendicular, and do they meet
12;14;6;A1b;Induction: divisible by 19
13;16;11;D1,D2;Symmetric functions and related roots
14(a);18;3;D14;Find a stationary point without calculus
14(b)–(c);18;7;E6,E1;Integral that gives arctan, then an improper integral
15;20;10;B8b;Sum a series of sines with de Moivre
16;22;16;I11,I8,I7;Bungee jumper as a differential equation
#fm-3M-JUN23
1;2;1;MA1,MC7;Dimensions of power
2;2;1;ME6;Moment of a force given as a vector
3;3;1;ME2;Centre of mass of a disc on a rectangle
4;3;2;MD3,MD1;Force on a car rounding a bend
5(a);4;5;ME4;Centre of mass of a solid of revolution
5(b);5;2;ME5;The same solid hanging from its edge
6;6;12;MD6,MC2;Sphere on a string: show tension is greatest at the bottom
7;8;13;MB3,MB1;Particles collide at angles and join: find the impulse
8;10;13;MC4,MC3,MC6;Block on an elastic string: does it reach the wall
#fm-3S-JUN23
1;3;1;SA1;Probability from a discrete cdf
2;3;1;SF4,SB1;Gap between showers and the matching Poisson model
3;4;3;SH1;98% interval with known standard deviation
4;5;5;SG1;t-test from summary statistics
5;6;8;SE3,SE2,SE4;Schools and activities: combining cells, then the test
6;8;7;SD8,SD7,SA6;Two-round game: mean and variance of a total
7;10;11;SB5,SC1,SB4,SB1;Faulty toys: test a Poisson mean
8;12;14;SD1,SD6,SD3,SD4;Trig pdf: k, cdf, median and mean
#acc-1-JUN23
01;2;1;3.16c,3.17c;Who does not need the schedule of non-current assets
02;2;1;3.4e;Spot the error of principle
03;3;1;3.4c;Debit side of the purchases ledger control account
04;3;1;3.3f;Spot the capital income
05;4;1;f-ic;Interest cover formula
06;4;1;3.3b,3.6c;Where to record a recovered debt first
07;5;1;3.4g;Correct the profit after interest was posted to the wrong side
08;5;1;3.4c,3.14b;Find credit sales from receivables figures
09;6;1;3.6b;Depreciation entry for a vehicle that was sold
10;7;1;3.6c;Change in the provision for doubtful debts
11;7;3;3.4e;Why a missing invoice might not be noticed
12;8;7;f-cos,3.5c,3.6d,f-mu;Gross profit with goods for own use and damaged stock
13;12;10;3.15b,3.15a;Current account for one partner
14.1;16;14;3.16a,3.7b,3.16e,3.16d;Statement of changes in equity with bonus and rights issues
14.2;19;6;3.16e,3.16d;What a bonus issue and revaluation mean for shareholders
15.1;20;14;3.6e,3.6b,3.4b,3.14b;Assets section rebuilt after files were lost
15.2;23;6;3.14d;Should a small business switch to single entry
16;24;25;3.16b,3.8c,3.2b,x-c;Best way to cut an overdraft: manage cash or take a loan
17;30;25;3.18a,3.18d,x-c;Finance director with a hidden interest in a supplier
#acc-2-JUN23
01;2;1;3.3a;Source document for a direct debit
02;2;1;f-mu;Mark-up formula
03;3;1;3.10e;Benefit of marginal costing
04;3;1;3.12b,f-oar;Standard cost of one unit with overheads
05;4;1;f-dy;Dividend yield formula
06;4;1;3.11b;Actual material cost from the variances
07;5;1;3.3d,3.4g;Bank and profit after a missed cheque
08;5;1;3.9c;Material purchases budget
09;6;1;f-uoa,3.12b;Over- or under-absorbed overheads
10;6;1;3.7c;Closing balance on the corporation tax account
11;7;3;3.2a;One advantage of becoming a limited company
12;8;7;3.12c;Total cost of a product with activity-based costing
13;10;10;3.10c,3.10b,f-be,f-mos;Read a break-even graph, margin of safety and profit
14.1;12;6;3.9d;Budgeted income statement for a new business
14.2;14;8;3.9d;Budgeted statement of financial position
14.3;15;6;3.9d,3.9a;How useful that budget is to the owner
15.1;16;12;3.13c,3.13a,f-npv;NPV of a new machine
15.2;18;2;3.13b,f-pb;Payback period of the machine
15.3;19;6;3.13d;Should every project over two years be rejected
16;20;25;3.10d,3.10f,x-c;Scissors: make at home or buy from overseas
17;26;25;3.11e,3.11b,3.11c,x-c;Sofas: what really caused the drop in profit
#eco-1-JUN23
1;3;2;x-qs,f-idx;Index number for car sales
2;3;4;3.1.3.6,3.1.3.1;Data linking car sales to demand for batteries
3;3;9;3.1.8.4,3.1.8.2;Diagram: market failure from making batteries
4;3;25;3.1.8.9,3.1.8.4;Policies to cut the environmental harm from cars
5;5;2;x-qs;Mean and median growth in earnings
6;5;4;3.1.7.2;Data on work no longer protecting against poverty
7;5;9;3.1.6.2,3.1.6.3;Diagram: lower benefits and lower wages
8;5;25;3.1.7.3,3.1.7.2;Policies to reduce in-work poverty
9;6;15;3.1.5.4,3.1.5.10;Why monopolistic competition is inefficient in the long run
10;6;25;3.1.8.7,3.1.5.10;Does competition policy harm long-run efficiency
11;6;15;3.1.6.2;What determines the supply of labour
12;6;25;3.1.6.4,3.1.6.5;Employer power balanced by trade unions
13;7;15;3.1.5.9;How contestability affects an industry
14;7;25;3.1.8.8;Is privatisation always beneficial
#eco-2-JUN23
1;3;2;x-qs;Ireland's corporation tax against the average
2;3;4;3.2.1.2;Data comparing Ireland with France and Spain
3;3;9;3.2.5.1,3.2.3.1;Diagram: growth and a budget surplus
4;3;25;3.2.5.1,3.2.6.1;Would higher corporation tax harm Ireland
5;5;2;x-qs;Bonds bought in 2020 for each £1 in 2009
6;5;4;3.2.4.3,3.2.1.2;Data on whether QE has worked
7;5;9;3.2.4.2,3.2.3.2;Diagram: less bank credit and more unemployment
8;5;25;3.2.4.3;Is continued QE damaging
9;6;15;3.2.6.1;Causes of globalisation
10;6;25;3.2.6.1;Has globalisation been good for the UK
11;6;15;3.2.2.5;What shifts short-run aggregate supply left
12;6;25;3.2.3.4,3.2.1.1;Reconciling conflicts between objectives
13;7;15;3.2.3.1;Causes of economic growth
14;7;25;3.2.3.1,3.2.1.4;Does growth usually raise living standards
#eco-3-JUN23
1;2;1;3.1.3.3,3.1.3.5;What moved the market for lemons
2;3;1;3.1.1.4,3.1.1.3;The environment as a scarce resource
3;3;1;f-xed,3.1.3.2b;Cross elasticity for two kinds of nuts
4;3;1;3.2.1.4;Weakness of nominal income as a measure
5;4;1;3.2.2.1;Balance injections and withdrawals
6;4;1;3.2.4.3;What raising interest rates is for
7;5;1;3.1.2.3;Which biases explain a rush for insurance
8;5;1;3.1.5.3;Perfect competition moving to the long run
9;6;1;3.1.5.8,3.1.4.8;Rivals challenge a market leader
10;6;1;f-mult,3.2.2.4;Find the marginal propensity to consume
11;6;1;3.2.3.1;Output gaps from growth rates
12;7;1;f-fish,3.2.3.3;What monetarists treat as stable in MV = PQ
13;7;1;3.1.4.3;Where diminishing returns begin
14;8;1;f-rev,3.1.4.6;Marginal revenue when total revenue peaks
15;8;1;3.1.5.2;Result of owners and managers being separate
16;9;1;3.2.3.4;Movement between Phillips curves
17;9;1;3.2.5.1;Role of the Office for Budget Responsibility
18;10;1;3.2.4.3;How the Bank could raise the money supply
19;11;1;3.1.3.6;Carrots and potatoes as related markets
20;12;1;3.1.8.4;Socially best output on a diagram
21;12;1;3.2.6.3;Debit in the secondary income account
22;13;1;3.2.6.2;Absolute and comparative advantage
23;14;1;3.2.6.4;Changes in currency values
24;14;1;3.1.8.8,3.1.8.10;What regulatory capture means
25;15;1;3.1.6.3;What would raise a competitive wage
26;15;1;3.1.6.1;What affects the elasticity of demand for labour
27;16;1;3.1.7.1;Change in income distribution between two years
28;17;1;3.2.2.6,3.2.5.2;Effect of spending on research and development
29;18;1;3.2.4.4;Example of moral hazard
30;19;1;3.2.5.1;Growth of the national debt from budget balances
31;20;10;x-cs,3.2.6.5;Sri Lanka: is it more developed than its neighbours
32;24;15;x-cs,3.1.3.5,3.1.3.4;Sri Lanka: why tea prices move up and down
33;28;25;x-cs,3.2.5.1;Sri Lanka: should it cut spending to reduce debt
#fm-1-JUN22
1;2;1;I7;Period of simple harmonic motion
2;3;1;B6;Simplify a quotient in modulus–argument form
3;4;1;H2;Derivative of sech x
4;4;1;C10;Eigenvalue of a product of matrices
5(a);5;5;B1,B3;Quartic: use a complex root to find the rest
5(b);5;1;D8;Quartic inequality from its roots
6(a);6;4;H4;Prove the log form of artanh x
6(b);7;4;H6;Solve an equation in sech² and tanh
7;8;9;C6,C7;Inverse matrix in terms of k, then solve three equations
8;10;11;B7;Shade a region on an Argand diagram, find the least |z|
9;12;14;G2,G3,C5;Sketch r² = 9 sin 2θ, find its area, then transform it
10(a);16;6;F3;Angle between a line and a plane
10(b)–(c);17;6;F6b;Distance between parallel planes, and a reflected point
11;18;19;I10,I8,I11,I7;Two elastic strings, then critical damping
12;22;17;B11,B10,B8a;Fifth roots of unity and a regular pentagon
#fm-2-JUN22
1;2;1;B2;Imaginary part of a quotient
2;2;1;E3;Mean value of a function
3;3;1;D1;α² + β² from the coefficients
4;3;1;H1;Which hyperbolic graph meets y = sinh x once
5;4;4;A1a;Induction proof for the sum of cubes
6;5;3;J1;Does the mid-ordinate rule over- or underestimate
7(a);6;2;D12;Find a function’s constants from its asymptotes
7(b);6;6;D9;Inequality with a rational function
8(a);8;6;D5;Maclaurin series for sec x
8(b);9;4;D7;Limit using the series
9(a);10;4;J3;Improved Euler method
9(b);10;10;I1,I2;Solve the same equation exactly
10;12;7;D16,D15;Transform a hyperbola and find its asymptotes
11;14;9;C10,C4,C3a;Eigenvectors and invariant lines of a transformation
12;16;11;E2;Volume of revolution
13;18;16;C3a;Matrix for reflection in y = mx
14;22;14;I9,I3;Rabbits and birds of prey (coupled equations)
#fm-3M-JUN22
1;2;1;MB4;Impulse from a force–time graph
2;2;1;MC7;Power of a car at constant speed
3;3;1;ME1;Centre of mass of three particles on a rod
4;4;5;MA1,MA2;Dimensions of force, then an orbital speed formula
5;5;4;MC5;Train hits a buffer: work done by a variable force
6;6;7;MD4;Show velocity is perpendicular to position, and the force is constant in size
7;8;11;MB1;Snooker balls: momentum in two dimensions
8;10;8;MC3,MC1;Crate pulled over rough ground using energy
9(a);13;2;ME2;Centre of mass of two joined blocks
9(b);14;10;ME6,ME5;Rod resting on the blocks: will they slide or topple
#fm-3S-JUN22
1;2;1;SA6;Variance of a discrete uniform distribution
2;2;1;SD2,SD1;Probability from a two-part pdf
3;4;5;SF1,SF2;Derive the exponential cdf and use it
4;5;5;SB4,SB2,SB3;Daisies and dandelions: add two Poisson variables
5;6;6;SH4,SH3;Apple masses: 99% interval and a claim
6(a);8;6;SA4,SA1;Find unknown probabilities from the mean and variance
6(b);9;2;SD8,SA5;Variance of a combination of X and Y
7;10;9;SE2,SE5,SC1;Air quality in two countries: association test
8;12;11;SD6,SD3,SD4;From a cdf: find k, the median and the mean
9;14;4;SD7;Battery life with a rectangular model
#acc-1-JUN22
01;2;1;3.1a;True or false: what accountants do
02;2;1;3.5a,3.6a;Define the accruals concept
03;3;1;f-lcr;Liquid capital ratio formula
04;3;1;3.15a;What goes in an appropriation account
05;4;1;3.3f;Add up the capital expenditure on a machine
06;4;1;3.4c;Opening balance on a purchases ledger control account
07;5;1;3.6b;Profit or loss on selling a vehicle
08;5;1;3.15f,3.15d;Payment to a partner who leaves
09;6;1;3.14b;Work out how much cash was stolen
10;6;1;3.17d,3.4e;Which error software is most likely to prevent
11;7;6;3.2b;Two advantages of using an overdraft
12;8;5;3.6a;Rent receivable account with amounts owed and in advance
13;10;9;3.4f,3.4g;Suspense account, then the corrected profit
14.1;12;14;3.16b;Operating profit to net cash flow reconciliation (IAS 7)
14.2;15;6;3.16b,3.16f;Is preparing a statement of cash flows a waste of time
15.1;16;14;3.6e,3.6b,3.3i;Sole trader income statement from a trial balance
15.2;20;6;3.8b,f-prr;Is the business really making a good profit
16;22;25;3.15e,3.2a,3.17e,x-c;Which partner should a shoe maker bring in
17;28;25;3.17a,3.17b,f-dy,f-eps,x-c;Social media company or supermarket: which shares to buy
#acc-2-JUN22
01;2;1;3.2b;Which finance has no interest
02;2;1;f-tpd;Trade payable days formula
03;3;1;3.12a;Share maintenance overheads between departments
04;3;1;f-eps;Earnings per share formula
05;4;1;3.18a;Which ethical principle training supports
06;4;1;3.9a;What is not a benefit of budgeting
07;4;1;3.1b;What does not apply to management accounting
08;5;1;3.3c;Missing returns figure in a customer's account
09;6;1;3.3b,3.3d;Recording discount allowed
10;6;1;3.9c;Opening inventory in a production budget
11;7;3;3.8d;One limitation of using ratios
12;8;9;3.6b,3.3h,f-sl;Non-current assets with month-by-month depreciation
13;10;8;3.9b;Cash budget for a new business
14.1;12;8;3.11d,3.11b,3.11c,f-spv,f-svv;Material, labour and sales variances
14.2;14;6;3.11e;Reconcile actual profit with budgeted profit
14.3;16;6;3.11a;Do unchanged standards motivate staff
15.1;17;7;3.10e,3.10b,f-cpu;Work out the target profit for a tent maker
15.2;18;7;3.10e,f-tp;New selling price that keeps the same profit
15.3;19;6;3.10d,3.12e;Is marginal costing right for a one-off order
16;20;25;3.12c,3.12d,3.12e,x-c;Should the company move to activity-based costing
17;26;25;3.13d,3.17e,x-c;Stadium or shopping centre: which development
#eco-1-JUN22
1;3;2;x-qs;Weekly against monthly platform workers
2;3;4;3.1.6.2;Data on why more people became self-employed
3;3;9;3.1.6.5,3.1.6.6;Diagram: how a union can win higher pay
4;3;25;3.1.6.4,3.1.8.9,3.1.6.6;Does the gig economy need government intervention
5;5;2;x-qs,f-pct;How much dearer one supermarket's basket is
6;5;4;3.1.5.8,f-cr;Data showing supermarkets are competitive
7;5;9;3.1.5.5a,3.1.5.5b;Diagram: interdependence between supermarkets
8;5;25;3.1.5.5b,3.1.5.8,3.1.5.11;Are supermarkets serving customers well
9;6;15;3.1.8.1;How the price mechanism allocates resources
10;6;25;3.1.8.5,3.1.8.3,3.1.8.9;Should the state provide free high-speed internet
11;6;15;3.1.8.2;Complete and partial market failure
12;6;25;3.1.8.10,3.1.8.9;Does government failure make intervention pointless
13;7;15;3.1.7.1;Causes of unequal pre-tax incomes
14;7;25;3.1.7.3;Best way to reduce inequality in disposable income
#eco-2-JUN22
1;3;2;x-qs,f-idx;Index of Egypt's real GDP
2;3;4;3.2.6.1,3.2.3.1;Data linking growth to foreign investment
3;3;9;3.2.6.1,3.2.2.6;Diagram: foreign investment and higher exports
4;3;25;3.2.6.5,3.2.6.1;Should African nations try to attract foreign investment
5;5;2;x-qs;Average unemployment in two countries
6;5;4;3.2.3.4;Data on unemployment against inflation
7;5;9;3.2.3.3,3.2.6.2,3.2.2.5;Diagram: lower tariffs and lower inflation
8;5;25;3.2.1.1,3.2.3.3,3.2.3.4;Should low inflation be the main objective
9;6;15;3.2.6.3;Expenditure-switching policies and a trade deficit
10;6;25;3.2.6.4;Floating or fixed exchange rates
11;6;15;3.2.3.1;Problems of a large positive output gap
12;6;25;3.2.5.2;Are interventionist supply-side policies best
13;7;15;3.2.6.3,3.2.2.3;Why the value of UK exports changes
14;7;25;3.2.6.2;Does international trade always benefit nations
#eco-3-JUN22
1;2;1;3.1.1.1;What a positive statement is
2;2;1;3.1.2.4;Spot the nudge for healthier eating
3;3;1;3.1.1.5,3.1.1.4;Opportunity cost along a PPF
4;4;1;3.2.1.3,f-idx;Weighted price index
5;4;1;3.2.1.4;Why PPP exchange rates are used
6;5;1;3.2.5.1,3.2.2.2;Fiscal policy to lower output
7;6;1;3.1.8.9;How property rights reduce market failure
8;6;1;3.1.3.2a,f-ped,f-rev;Price cut and total revenue on a demand curve
9;7;1;3.1.5.7;Name the pricing practice
10;7;1;f-fish,3.2.3.3;Price change from the Fisher equation
11;7;1;3.2.4.4;When systemic risk is most likely
12;8;1;3.2.2.2,3.2.2.6;What moves an AD/AS equilibrium
13;9;1;3.2.6.2;Role of the World Trade Organisation
14;9;1;3.1.3.4;Why car supply might be elastic
15;10;1;3.2.2.5,3.2.2.2;Diagram for better production technology
16;11;1;3.1.7.2;Why relative poverty exists
17;11;1;3.2.5.1;Progressive, proportional or regressive tax
18;12;1;3.2.5.2,3.2.3.2;Supply-side policy for the natural rate of unemployment
19;12;1;3.1.5.11,3.1.5.6;Deadweight loss from monopoly
20;13;1;3.1.5.3;Fall in demand in perfect competition
21;13;1;3.1.2.1;Read a marginal utility graph
22;14;1;3.2.3.1;Signs of an economic boom
23;14;1;f-real,3.2.1.3;Real GDP at earlier prices
24;15;1;3.1.5.4;Monopolistic competition in the short run
25;16;1;f-yield,3.2.4.1;Yield on a government bond
26;17;1;3.2.4.2;Liquid assets on a bank's balance sheet
27;18;1;3.2.3.2;Structural and seasonal unemployment in seaside towns
28;18;1;3.1.6.4;Competitive labour market becomes a monopsony
29;19;1;3.2.6.5;Trend in the Human Development Index
30;19;1;3.1.8.6;Type of labour immobility
31;20;10;x-cs,3.1.5.8;Aircraft makers: which has been more successful
32;24;15;x-cs,3.1.3.1;Aircraft makers: factors behind future sales
33;28;25;x-cs,3.1.8.9,3.2.5.2;Aircraft makers: should government give support
#fm-1-NOV21
1;2;1;D3;Evaluate a sum with 20 terms
2;2;1;B1,B3;Find a quadratic’s constant from a complex root
3;3;1;G1;Turn a polar equation into a Cartesian one
4;4;5;H6;Solve an equation in tanh² and sech
5;6;5;A1c;Induction proof for a matrix power
6;8;10;B3,B4;Equation with conjugates, then a quadrilateral on an Argand diagram
7;10;7;D10,D11;Sketch |f(x)|, 1/f(x) and f(|x|)
8;12;6;J2;Euler's step-by-step method
9;14;4;D7,E9;Limit of xe⁻ˣ
10;15;6;E1,E9;Improper integral of ln x, showing the limit
11;16;12;F3,F2,F6b;Angles, a plane and a shortest distance
12;18;14;C6,C7,xplanes;Inverse matrix in terms of p, then where planes meet
13;21;3;D16;Does the order of two transformations matter
14;22;12;H5,D15;Area between a hyperbola and a circle
15;24;13;I10,I8,I11;Strings with friction, then with oil
#fm-2-NOV21
1;2;1;C6;Spot the singular matrix
2;2;1;B5;Argument of a number in the third quadrant
3;3;1;F4,F1;Which line is perpendicular to L
4;4;7;D4,D3;Method of differences leading to a standard sum
5;6;5;D2;Cubic with related roots
6;8;8;D16,D15;Transformations of ellipses
7;10;7;E7;Surface area made by rotating an astroid
8;12;6;B7;Loci on an Argand diagram
9;14;14;G2,G1,G3;Polar curve: sketch, convert and find an area
10;16;13;I3,I1;Model a seabird colony with a differential equation
11;18;9;F1,C3b;Matrix that maps one line onto another
12;20;12;E8;Reduction formula for xⁿ sinh x
13;22;16;B8a;cos 6θ by de Moivre, then solve an equation
#fm-3M-NOV21
1;2;1;MC6;Modulus of elasticity from stored energy
2;3;1;ME6;Moment of a couple
3;4;3;MB3;Impulse on a ball that turns through a right angle
4;5;4;MA1,MA2;Dimensions of stiffness, then an oscillation formula
5(a);6;4;ME3;Centre of mass of a lamina by integration
5(b);7;3;ME5;The lamina hanging from a corner
6;9;4;MB2,MC2;Energy lost in a bounce
7;10;9;MD6,MC2;Pendulum that wraps around a bar
8;14;11;MC5,MC3;Lift with a changing force: work and energy
9;16;10;MD5,MC4;Conical pendulum on an elastic string
#fm-3S-NOV21
1;2;1;SA6;Probability from a discrete uniform distribution
2;2;1;SA5,SD5;Variance of aX + b
3;3;5;SA3,SA1,SA5;Mean score in a game, then a scaled payout
4;4;6;SH2,SH3;Work back from the width of an interval
5;6;6;SD6,SD4;Get the pdf from a cdf, then the variance
6;8;7;SE3,SE2;Speeding offences: association test steps
7;10;11;SF3;Prove the exponential mean and variance
8(a);12;3;SB1,SB3;Is a Poisson model suitable for complaints
8(b);13;6;SB5,SB4;Has the total rate changed: Poisson test
8(c);14;4;SC2;Power of that test
#acc-1-NOV21
01;2;1;f-tpd;Trade payable days formula
02;2;1;3.5b;Concept broken by changing depreciation method
03;3;1;3.16f;What accounting standards are not for
04;3;1;3.14a,f-cap;Find profit from opening and closing capital
05;4;1;3.15c;What applies when there is no partnership agreement
06;4;1;f-dy;Dividend yield formula
07;5;1;3.15d,3.15e;Share of a revaluation before a partner joins
08;5;1;3.5c,f-mu;Correct a stock value for a returned item
09;6;1;3.4b;Find the cash book balance from the bank statement
10;6;1;3.4c;Closing trade payables
11;7;3;3.5a;Why the going concern concept matters
12.1;8;6;3.6b,f-rb;Disposal account for equipment
12.2;9;3;3.6c;Provision for doubtful debts account
13;10;8;3.7a;Income statement from profit from operations down
14.1;12;14;3.15a,3.15e;Appropriation account when a partner joins mid-year
14.2;15;6;3.15b;Should capital and current accounts be combined
15.1;16;14;3.4f,3.3d;Journal entries to correct six problems
15.2;19;6;3.4a,3.4e;Does a balancing trial balance mean no errors
16;20;25;3.17d,3.1c,3.17e,x-c;Restaurant chain: should it buy accounting software
17;26;25;3.2b,3.16e,3.17e,x-c;Issue shares to buy a growing company
#acc-2-NOV21
01;2;1;3.10a;What type of cost supervisors' salaries are
02;2;1;f-cr;Current ratio formula
03;3;1;3.9a;Advantage of zero-based budgeting
04;3;1;3.10e,f-lf;Which product to make first when labour is short
05;3;1;f-svv,3.11d;Sales volume variance
06;4;1;f-itd;Inventory turnover in days formula
07;4;1;f-muv,3.11b;Material used, from the usage variance
08;5;1;f-gpm,3.8b;Why a gross profit margin might fall
09;5;1;3.1b;What a management accountant never does
10;5;1;3.2a;What is not true of a plc
11;6;3;3.11a;One disadvantage of standard costing
12;6;7;3.12b,3.12e,f-oar,f-uoa;Income statement with absorption costing
13;8;10;3.9c;Labour budget with overtime, and why it helps
14.1;10;14;3.4g,3.8c,3.6a;Correct both profit and the bank balance
14.2;12;6;3.8c;Can the owner afford to take the drawings
15.1;14;5;3.10b,f-be;Break-even point for a factory
15.2;15;9;3.10b,f-cpu;Marginal costing statement for a bigger factory
15.3;16;6;3.10c;How useful break-even analysis is here
16;18;25;3.13d,3.2b,x-c;Should a car maker invest in electric cars
17;24;25;3.18d,3.18a,3.17c,x-c;Unethical requests from a managing director
#eco-1-NOV21
1;3;2;x-qs,f-prof;Average profit on a new drug
2;3;4;3.1.5.8;Data on competition and generic drug prices
3;3;9;3.1.5.6,3.1.5.3;Diagram: monopoly price against competitive price
4;3;25;3.1.5.6,3.1.5.5a,3.1.5.10;Does the drug industry's structure harm consumers
5;5;2;x-qs;Earnings from a percentage pay gap
6;5;4;3.1.6.7;Data on the ethnic pay gap by age
7;5;9;3.1.6.7,3.1.6.2;Diagram: unrecognised qualifications and lower pay
8;5;25;3.1.6.7,3.1.7.3;Policies to reduce the ethnic pay gap
9;6;15;3.1.5.3,3.1.5.10;Why perfect competition should be efficient
10;6;25;3.1.4.8,3.1.5.8;Does technology make markets more competitive
11;6;15;3.1.3.2b,f-xed,3.1.3.6;Cross elasticity and how markets are related
12;6;25;3.1.2.1,3.1.2.3;Do people always act rationally
13;7;15;3.1.4.5;Internal and external economies of scale
14;7;25;3.1.5.2;Effects of owners and managers being separate
#eco-2-NOV21
1;3;2;x-qs,f-yield;Average yield on Greek bonds
2;3;4;3.2.5.1,3.2.4.1;Data on Greek and UK national debt
3;3;9;3.2.2.2,3.2.2.4,3.2.3.2;Diagram: spending cuts and private-sector jobs
4;3;25;3.2.5.1;Is a rising national debt damaging
5;5;2;x-qs,3.2.1.3;South Korea's inflation rate from an index
6;5;4;3.2.4.3;Data on why interest rates might be cut
7;5;9;3.2.2.6,3.2.3.1;Diagram: R&D and long-run growth
8;5;25;3.2.6.3,3.2.5.2;Policies to boost exports and the trade surplus
9;6;15;3.2.6.4;How to stop a currency rising
10;6;25;3.2.6.4,3.2.1.4;A stronger pound and the standard of living
11;6;15;3.2.2.3;Causes of rising consumption
12;6;25;3.2.2.3,3.2.2.1;Is a fall in savings good for the UK
13;7;15;3.2.4.2;Role of commercial banks
14;7;25;3.2.3.1,3.2.4.4;Policies to reduce cyclical instability
#eco-3-NOV21
1;2;1;3.1.6.1;Why graduates tend to earn more
2;2;1;3.2.5.2;Which statement on supply-side policy is right
3;3;1;3.1.8.4,3.1.8.5;Read an externality diagram
4;4;1;3.2.3.4;Where objectives clash in the short run
5;4;1;3.2.6.5;GDP per person against development
6;5;1;3.1.1.5,3.1.1.4;Opportunity cost on a PPF
7;6;1;3.2.4.2;Read a bank's balance sheet
8;6;1;3.1.8.3;Free-rider problem
9;7;1;3.1.5.11,3.1.8.9;Consumer surplus when buses are made free
10;8;1;3.2.5.1;How to fund spending and still cut the debt
11;8;1;3.1.2.2;Asymmetric information in a used motorbike sale
12;9;1;3.2.2.2,3.2.2.6;What moved the economy between two points
13;10;1;3.1.2.4,3.1.2.3;Automatic pension enrolment
14;10;1;3.2.4.3;Effect of a rise in Bank Rate
15;10;1;3.1.6.6;When a minimum wage works best
16;11;1;3.1.5.3;Price rise for a firm in perfect competition
17;12;1;3.2.3.2;Calculate the unemployment rate
18;13;1;3.1.8.9;Price and tax revenue after a sugar tax
19;14;1;3.2.2.3;What the accelerator predicts
20;14;1;3.1.3.2a,3.1.5.4;Raising profit when demand is unit elastic
21;15;1;3.1.5.1,3.1.4.7;What a firm's cost and revenue diagram shows
22;16;1;3.2.3.1;Shocks that close a negative output gap
23;16;1;3.1.4.8;Effect of new technology on firms
24;17;1;3.1.3.6,3.1.3.5;Tea and coffee as substitutes
25;17;1;3.2.3.1;Growth below trend
26;18;1;3.2.4.1;What the money market is
27;18;1;3.1.6.2;Why labour supply shifted
28;19;1;3.2.1.3,f-idx;Real GDP from an index
29;19;1;3.2.6.3;Spot the expenditure-switching policy
30;20;1;3.2.2.5,3.2.2.2;What moved an AD/SRAS equilibrium
31;21;10;x-cs,3.1.8.4;Climate change: should policy focus on transport
32;25;15;x-cs,3.1.8.2,3.1.8.4;Climate change: why markets do too little
33;30;25;x-cs,3.1.8.9;Climate change: policies to reach net zero
#fm-1-NOV20
1;2;1;E1;Spot the integral that is not improper
2;2;1;C3b;Rotation about the x-axis
3;3;1;D1;Spot the false statement about roots and coefficients
4;4;6;B1,B3;Quartic with a given complex root
5;6;9;D15,D16;Hyperbola as a locus, then transformations
6;8;9;B11,B10;Seventh roots of unity
7;10;7;xplanes,C8;Three planes that share a line, using a determinant
8;12;6;D1;Cubic whose roots form an arithmetic sequence
9;14;13;D14,D13;Range, oblique asymptote and sketch of a rational function
10;18;10;I1,I2;Integrating factor with a boundary condition
11(a);20;6;F5,F6b;Distance between parallel lines
11(b);22;5;F6a;Where two lines meet
12;24;8;H4,H5;Log form of arcosh and a related integral
13;26;12;I7,I10;Show motion is simple harmonic with two strings
14;28;6;H6,D4;Sum of a cosh series by differences
#fm-2-NOV20
1;2;1;F5;Odd one out among vector products
2;2;1;B5;Which statement about arguments is false
3;3;1;E5;Gradient of arcsin x
4;4;3;C1,C2;Matrix product equal to a multiple of I
5;5;5;D9;Inequality with a rational function
6;6;5;D3;Sum the integers that are not squares or cubes
7;7;5;J1;Simpson's rule for a volume
8(a);8;6;C9;Factorise a determinant
8(b);9;3;C5;Volume scale factor
9;10;7;C3a;Rotation matrices and exact cos π/12
10;12;6;A1a;Induction proof for a sequence
11(a);14;4;D6,D5;General term built from standard series
11(b);15;4;D7;Limit using series or l'Hôpital
12;16;12;I1,I2;Integrating factor differential equation
13;18;10;I5,I4;What to do when the usual particular integral fails
14;20;11;G2,G3;Sketch a polar curve and find an area
15;22;16;F2,F6a,F1;Plane, lines and the centre of a circle in 3D
#fm-3M-NOV20
1;2;1;ME1,ME2;Centre of mass of a rod with two particles
2;2;1;MC5,MC6;Work done stretching a spring further
3;3;2;MA1;Dimensions of angular speed
4;4;8;MC7;Car's greatest power and acceleration with resistance
5;6;13;MB4,MB3,MB2;Ball and wall: impulse of a variable force
6;10;9;MD4,MD2;Build position and acceleration vectors for a circle
7;12;8;MC3,MC1;Box pulled over rough ground using energy
8;14;8;ME6;Ladder leaning over a wall, about to slip
#fm-3S-NOV20
1;2;1;SD2,SD7;Probability from a constant pdf
2;2;1;SC1;Probability of a Type I error
3;3;4;SH2,SH4;Giraffe masses: large sample against small sample
4;4;9;SA6,SA5;Prove a variance for a discrete uniform variable
5(a)–(b);6;4;SB5;Runners passing a shop: use a critical region
5(c);7;3;SC2;Power of the runners test
6;8;8;SF2,SF1,SF3;Breaks in a water pipe: is an exponential model right
7;10;8;SG1,SC1;February rainfall: t-test and Type II error
8;12;6;SE3,SE5,SE2;Snacks: spot the mistake and finish the test
9;14;6;SD5,SD8;E(X³ + Y) from a cdf and a table
#acc-1-NOV20
01;2;1;3.3a;Source document for a dishonoured cheque
02;2;1;3.4d;Which error a trial balance reveals
03;3;1;3.3b;Where to record buying an asset on credit
04;3;1;3.15b;Credit entries in a partner's current account
05;3;1;3.3f;What type of item a bank loan is
06;4;1;f-rocl;ROCE formula
07;4;1;3.4e,3.4f;Correct a complete reversal of entries
08;4;1;3.18c;What CCAB stands for
09;5;1;3.7a;Corporation tax paid in the year
10;5;1;3.3d;Payment after trade and cash discounts
11;6;3;3.1a;Why use both bookkeepers and an accountant
12;6;12;3.4b;Update the cash book and reconcile the bank
13;8;5;3.7b,3.16e;Statement of changes in equity with a bonus issue
14.1;10;14;3.16c,3.16d;Schedule of non-current assets
14.2;13;6;3.16d;What revaluing buildings would mean
15.1;14;14;3.6e,3.6d,3.3i;Online shop income statement from a trial balance
15.2;17;6;3.5c,3.5b,3.6d;Do the adjustments help the accounts, using concepts
16;18;25;3.17a,3.17b,f-pe,f-dc,x-c;Bank or online retailer: which shares to buy
17;24;25;3.18a,3.18d,3.18b,x-c;Pressure to make profits look bigger
#acc-2-NOV20
01;2;1;3.3a;What a cheque counterfoil records
02;2;1;3.6c,3.3e;Double entry for a recovered debt
03;3;1;f-mu;Mark-up formula
04;3;1;f-cos;Credit entries in cost of sales
05;3;1;3.2a;What changes when a sole trader becomes a company
06;4;1;f-gear,3.2b;Which finance lowers gearing
07;4;1;3.6d;Entries for goods taken for own use
08;4;1;3.6a;Wages expense with amounts owing
09;5;1;3.6a;Adjust the draft profit for owing and prepaid items
10;5;1;3.3e,3.3c;Supplier's balance after interest and a contra
11.1;6;6;3.6b,f-rb;Profit or loss on a sale with part-year depreciation
11.2;7;2;3.6e;Capital section for a sole trader
12.1;8;2;f-gear,3.8a;Calculate capital gearing
12.2;9;4;f-ic;Work back from interest cover to profit
13;10;6;3.13a;Turn project profits into net cash flows
14.1;12;14;3.12c;Profit statement with activity-based costing
14.2;15;6;3.12e;Should the company go back to absorption costing
15.1;16;14;3.9b;Cash budget for one month
15.2;19;6;3.8c,3.9b;Is paying suppliers later the best fix for cash flow
16;20;25;3.10d,3.10f,f-tp,x-c;Should the company accept a large discounted order
17;24;25;3.9a,3.9e,3.2a,x-c;Moving to zero-based budgeting and becoming a plc
#eco-1-NOV20
1;3;2;x-qs,f-pct;Share of plastic sent to landfill or burned
2;3;4;3.1.8.4;Data linking living standards to waste
3;3;9;3.1.8.2,3.1.8.4;Diagram: goods designed not to last
4;3;25;3.1.8.9,3.1.8.4;Policies to cut waste and boost recycling
5;5;2;x-qs;Care worker pay for each pound others earn
6;5;4;3.1.6.3,3.1.6.1;Data on pressure for care wages to rise
7;5;9;3.1.6.4;Diagram: a monopsony employer and low pay
8;5;25;3.1.8.9,3.1.8.5,3.1.8.10;Policies to improve social care
9;6;15;3.1.5.11,3.1.8.9;Effect of a tax on consumer and producer surplus
10;6;25;3.1.8.7,3.1.5.6,3.1.8.8;Should big technology firms be taxed and regulated more
11;6;15;3.1.1.5,3.1.1.4;Use a PPF to show the economic problem
12;6;25;3.1.7.3,3.1.8.10;Does reducing inequality improve welfare
13;7;15;3.1.2.2,3.1.8.6;Imperfect information and market failure
14;7;25;3.1.5.7;Is price discrimination always damaging
#eco-2-NOV20
1;3;2;x-qs;Average UK unemployment rate
2;3;4;3.2.1.2,f-real;Data on weak real wage growth
3;3;9;3.2.2.6,3.2.5.2;Diagram: productivity and real GDP
4;3;25;3.2.5.2;Are free-market labour reforms good for the UK
5;5;2;x-qs;US imports from China for each $1 of exports
6;5;4;3.2.6.2,3.2.6.3;Data on why the US might turn protectionist
7;5;9;3.2.6.2;Diagram: a tariff and the volume of imports
8;5;25;3.2.6.2,3.2.6.5;Should developing economies protect their industries
9;6;15;3.2.5.1;Causes of a falling budget deficit
10;6;25;3.2.5.1,3.2.6.3;Budget deficit or current account deficit: which matters more
11;6;15;3.2.3.2,3.2.3.1;Shocks that raise unemployment
12;6;25;3.2.3.4,3.2.1.1;Can objectives be met without conflict
13;7;15;3.2.6.4,3.2.3.1;A stronger currency and growth
14;7;25;3.2.6.4,3.2.6.2;Costs and benefits of joining a currency union
#eco-3-NOV20
1;2;1;3.1.1.1;Why economics is a social science
2;2;1;3.1.6.1;When demand for labour is wage elastic
3;3;1;f-real,3.2.1.2;Nominal growth, real growth and inflation
4;3;1;3.2.3.1,3.2.2.2;Output gaps on an AD/AS diagram
5;4;1;3.1.7.1;Has income become more equal
6;4;1;f-mult,3.2.2.4;Use the marginal propensity to consume
7;4;1;3.2.6.2;Features of a customs union
8;5;1;3.1.5.4;Monopolistic competition equilibrium
9;5;1;f-yield,3.2.4.1;Bond price and yield
10;6;1;3.2.4.3,3.2.4.4;When Bank Rate would rise
11;6;1;f-rev,3.1.4.6;Average and marginal from total revenue
12;7;1;3.1.2.1;When marginal utility is zero
13;7;1;3.2.3.3;Inflation against money supply growth
14;8;1;3.1.4.2;Why specialisation raises output
15;8;1;3.1.3.2a,f-rev;Price rise and total revenue
16;9;1;3.1.8.3;Private good or pure public good
17;9;1;3.1.3.5;New equilibrium when demand rises
18;10;1;3.1.8.9,3.1.8.5;Policy most likely to reduce market failure
19;10;1;3.2.3.4;What the long-run Phillips curve shows
20;11;1;3.1.6.4;Workers and wage under monopsony
21;11;1;3.2.5.1;What raises the national debt
22;12;1;3.2.1.3,3.2.1.2;Read CPI weights
23;13;1;3.1.8.4,3.1.8.9;Cost of a subsidy for solar panels
24;14;1;3.2.4.4;What moral hazard is
25;14;1;3.2.3.2;Work out the natural rate of unemployment
26;15;1;3.2.2.2,3.2.2.6;What moved the economy between two points
27;15;1;3.2.5.1;Define a proportional tax
28;16;1;3.1.5.3,3.1.5.2,f-cost;Best output from marginal cost data
29;17;1;3.2.6.4;Why the euro's value changed
30;17;1;3.1.2.3;Anchoring when buying a TV
31;18;10;x-cs,3.2.1.4;Living standards: did they improve from 2007 to 2017
32;22;15;x-cs,3.2.6.1;Living standards: effect of a world slowdown
33;27;25;x-cs,3.1.6.6;Living standards: should the living wage rise again
#fm-1-JUN19
1;2;1;H3;Which function is only defined for |x| < 1
2;2;1;D6;Spot the function from the start of its Maclaurin series
3;2;1;E3;Mean value of a function
4;3;4;B3,B2;Solve an equation containing z and z*
5;4;3;F3;Angle between a line and a plane
6;6;8;H6,H7;cosh³x + sinh³x in exponentials, then a cosh⁶/sinh⁶ identity
7;8;4;C3b,C6;Recognise a 3D rotation and find an unknown matrix
8;10;10;B8a;Use zⁿ − z⁻ⁿ to rewrite sin⁵θ, then integrate
9(a);12;5;B10;Find cube roots of a complex number
9(b);12;4;C5,B11;Area of the triangle of roots after a transformation
10;14;8;F6b;Closest point on a line to a given point, and the distance
11;16;7;I1,E6;Integrating factor differential equation
12;18;8;xplanes,C8;Three planes: values of k with no unique solution, and how the planes sit
13;20;14;D1,D2;Symmetric functions of roots, then a cubic with new roots
14;24;11;I8,I10,I11;Damped spring moving through oil
15;26;11;G1,G2;Tangent and area for a polar spiral
#fm-2-JUN19
1;2;1;B3,B2;Which statement about z and z* can be false
2;2;1;D13;Oblique asymptote of a rational function
3;2;1;D10;Modulus inequality
4;3;3;D3;Find the number of terms that gives a sum
5;4;4;E7;Arc length of a cosh curve
6;5;6;B7;Circle locus and least argument
7;6;6;F5,F2,F6b;Triangle area, plane equation, distance from the origin
8(a);8;4;D15;Tangent to a parabola
8(b);9;5;E2;Volume of revolution
9;10;13;C10,C11;Diagonalise a matrix and find the limit of Mⁿ
10;12;7;A1b;Induction: divisible by 6
11;14;8;F6b;Distance between skew lines
12;16;5;B1,B3;Cubic with a given complex root
13;18;10;E1,E9;Improper integral with x²e⁻²ˣ
14;20;12;D4;Partial fractions and method of differences
15;24;14;I9;Salt moving between two tanks (coupled equations)
#fm-3M-JUN19
1;2;1;MC6;Elastic potential energy in a spring
2;2;1;MD2;Convert revolutions per minute to rad s⁻¹
3;3;3;MA2;Find the powers in a kinetic energy formula for a spinning disc
4;4;8;MD6,MC2;Pendulum by a student's chin: greatest speed and tension
5(a)–(b);6;6;ME4;Prove where the centre of mass of a cone is
5(c);7;5;ME5;Does the cone topple or slide first
6;8;6;MB2,MB3;Ball hits a wall at an angle; is the wall smooth
7;10;9;MD5,MC4;Horizontal circle with an inextensible and an elastic string
8;12;11;MC6,MC2;Reverse bungee jump with two elastic ropes
#fm-3S-JUN19
1;2;1;SA5;Variance of 4X − 3
2;2;1;SC2;Probability of a Type II error
3;3;4;SH1,SH3,SH4;Confidence interval for a journey time, and testing a claim
4;4;7;SD7,SD1;Rectangular distribution, then a better model for a clothes line
5;6;7;SD3,SD1,SD2;Insurance claims: use the median to find k
6;8;9;SE2,SE1,SE5,SE4;Driving test centres: test for independence
7;10;9;SG1;Chocolate bar masses: t-test
8(a)–(b);12;7;SB2,SB4;Phone calls: Poisson probabilities
8(c);13;5;SF4,SF2;Waiting time until the next call`;

const paperName = (id) => {
  const [, n, option, month, year] = id.match(/^[a-z]+-(\d)([MS]?)-([A-Z]+)(\d\d)$/);
  const optionName = { M: " Mechanics", S: " Statistics" }[option] || "";
  return `${month === "JUN" ? "June" : "November"} 20${year}, Paper ${n}${optionName}`;
};

const byItem = {};
let paper = "";
for (const line of QUESTIONS.split("\n")) {
  if (line.startsWith("#")) { paper = line.slice(1); continue; }
  const [number, page, marks, keys, ...rest] = line.split(";");
  const [questionPaper, markScheme, insert] = PAPERS[paper];
  const question = {
    id: `${paper}-${number}`,
    name: `${paperName(paper)}, Q${number}`,
    about: rest.join(";"),
    marks: Number(marks),
    url: `${questionPaper}#page=${page}`,
    markScheme,
    insert: insert && Number(number) >= 31 ? insert : null,
  };
  for (const key of keys.split(",")) (byItem[`${paper.split("-")[0]}-${key}`] ||= []).push(question);
}
for (const [item, ids] of Object.entries(WHOLE)) {
  byItem[item] = ids.map((id) => ({
    id, name: paperName(id), about: "Whole paper", marks: null,
    url: PAPERS[id][0], markScheme: PAPERS[id][1], insert: PAPERS[id][2] || null,
  }));
}

export const questionsFor = (itemId) => byItem[itemId] || [];
