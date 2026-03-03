/* ═══ DATA ═══ */
const SHIFT_DATA = {
  0: {label:'Tất cả (48h)',events:2697,mal:307,wrn:409,ne:398,eff:87.9,prod:16052,kwh:4166,ukg:0.14,price:2000},
  1: {label:'Ca 1 (06-14h)',events:1295,mal:174,wrn:215,ne:213,eff:87.9,prod:5064,kwh:720,ukg:0.14,price:2000},
  2: {label:'Ca 2 (14-22h)',events:643,mal:63,wrn:83,ne:125,eff:95.6,prod:5508,kwh:720,ukg:0.13,price:2000},
  3: {label:'Ca 3 (22-06h)',events:759,mal:70,wrn:111,ne:60,eff:95.1,prod:5480,kwh:720,ukg:0.13,price:2000},
};

const M = [
  {id:'TC19i 01',sh:'#01',ser:'100396_01',s:'run',eff:85,mal:33,wrn:55,ne:39,auto:26,mtbf:9.8,slv:4.237,std:.112,en:468,kw:10.43,ap:80,tp:80,sp:80,sProd:76,p7d:7.6,p24h:1.5,op:'Nguyễn Văn A',opR:'Trưởng ca A',opC:'#3b82f6',
    ca:{1:{ev:118,mal:12,wrn:23,auto:10},2:{ev:71,mal:9,wrn:10,auto:4},3:{ev:136,mal:12,wrn:22,auto:12}},
    slvH:[4.23,4.22,4.21,4.18,4.21,4.28,4.16,4.23,4.24,4.11,4.2,4.25],
    setP:[{n:'CV giới hạn',v:'4.50 %'},{n:'Tốc độ ra cúi',v:'317 m/min'},{n:'Tốc độ mui',v:'380 mm/min'},{n:'Kéo dài chính',v:'145.00'},{n:'Mức đầy thùng',v:'1715 m'},{n:'Chi số mục tiêu',v:'4.20 ktex'}],
    curV:[{n:'Đầy thùng cúi',v:'1185 m',sp:[70,65,80,55,90,45,75,60,85,50]},{n:'Tốc độ thùng lớn',v:'520 1/min',sp:[52,52,52,52,52,52,52,52,52,52]},{n:'Trục DFK',v:'15 %',sp:[15,14,16,15,15,14,15,16,15,15]},{n:'Nhiệt độ',v:'42.3 °C',sp:[40,41,42,42,43,42,42,43,42,42]},{n:'Chi số cúi thực',v:'4.23 ktex',sp:[4.2,4.3,4.2,4.1,4.2,4.3,4.2,4.2,4.3,4.2]}],
    canD:[{n:142376,t:'28/02 16:30',k:4.210,cv:2.68},{n:142375,t:'28/02 12:15',k:4.230,cv:2.54},{n:142374,t:'28/02 07:42',k:4.180,cv:3.01},{n:142373,t:'27/02 22:10',k:4.250,cv:2.39}],
    errs:[{t:'18:31',s:'w',m:'Ngăn chứa thùng vào không có thùng',c:'W0523'},{t:'15:44',s:'c',m:'Bộ mở màng xơ mở',c:'E1900544'},{t:'13:15',s:'c',m:'IDF Đứt cúi',c:'E1553203'},{t:'13:13',s:'c',m:'IDF Đứt cúi',c:'E1553203'},{t:'07:05',s:'c',m:'IDF Đứt cúi',c:'E1553203'},{t:'07:01',s:'c',m:'IDF Đứt cúi',c:'E1553203'},{t:'04:22',s:'c',m:'IDF Đứt cúi',c:'E1553203'},{t:'01:39',s:'c',m:'Bộ phận cấp chưa sẵn sàng',c:'E0612'}]},
  {id:'TC19i 02',sh:'#02',ser:'100396_02',s:'err',eff:68,mal:46,wrn:40,ne:24,auto:17,mtbf:5.2,slv:4.204,std:.042,en:421,kw:6.31,ap:0,tp:80,sp:80,sProd:85,p7d:6.8,p24h:1.1,op:'Trần Văn B',opR:'VH ca A',opC:'#8b5cf6',
    ca:{1:{ev:131,mal:34,wrn:25,auto:10},2:{ev:42,mal:6,wrn:5,auto:1},3:{ev:65,mal:6,wrn:10,auto:6}},
    slvH:[4.22,4.23,4.27,4.19,4.17,4.23,4.23,4.19,4.18,4.27,4.19,4.14],setP:[{n:'CV giới hạn',v:'4.50 %'},{n:'Tốc độ ra cúi',v:'317 m/min'},{n:'Mức đầy',v:'1575 m'}],curV:[{n:'Chi số cúi',v:'— ktex',sp:[4.2,4.2,0,0,0,0,0,0,0,0]}],
    canD:[{n:138450,t:'28/02 14:20',k:4.190,cv:2.85},{n:138449,t:'28/02 08:30',k:4.230,cv:2.45}],
    errs:[{t:'19:02',s:'c',m:'IDF Đứt cúi',c:'E1553203'},{t:'16:30',s:'c',m:'Mạch an toàn bị ngắt',c:'E0380'},{t:'15:22',s:'c',m:'Mạch an toàn bị ngắt',c:'E0380'},{t:'14:10',s:'c',m:'Mô-đun an toàn',c:'E—'},{t:'12:45',s:'c',m:'IDF Đứt cúi',c:'E1553203'},{t:'11:30',s:'c',m:'Mạch an toàn bị ngắt',c:'E0380'}]},
  {id:'TC19i 03',sh:'#03',ser:'100396_03',s:'run',eff:91,mal:19,wrn:38,ne:42,auto:14,mtbf:13.2,slv:4.245,std:.138,en:492,kw:10.8,ap:80,tp:80,sp:80,sProd:82,p7d:8.1,p24h:1.7,op:'Nguyễn Văn A',opR:'Trưởng ca A',opC:'#3b82f6',
    ca:{1:{ev:60,mal:6,wrn:15,auto:6},2:{ev:140,mal:11,wrn:16,auto:5},3:{ev:51,mal:2,wrn:7,auto:3}},
    slvH:[4.28,4.18,4.25,4.19,4.18,4.23,4.21,4.22,4.21,4.2,4.74,4.22],setP:[{n:'CV giới hạn',v:'4.50 %'},{n:'Tốc độ ra cúi',v:'317 m/min'},{n:'Mức đầy',v:'1715 m'}],curV:[{n:'Đầy thùng',v:'890 m',sp:[50,55,60,65,70,75,80,85,88,89]},{n:'Chi số cúi',v:'4.22 ktex',sp:[4.2,4.2,4.3,4.2,4.2,4.2,4.2,4.2,4.2,4.2]}],canD:[{n:145200,t:'28/02 17:00',k:4.220,cv:2.31},{n:145199,t:'28/02 11:30',k:4.250,cv:2.18}],
    errs:[{t:'17:20',s:'w',m:'Kiểm tra áp suất hút',c:'E1651507'},{t:'08:15',s:'c',m:'IDF Đứt cúi',c:'E1553203'}]},
  {id:'TC19i 04',sh:'#04',ser:'100396_04',s:'warn',eff:78,mal:27,wrn:54,ne:54,auto:20,mtbf:11.9,slv:4.296,std:.193,en:455,kw:9.8,ap:75,tp:80,sp:80,sProd:68,p7d:7.0,p24h:1.3,op:'Lê Thị C',opR:'VH ca A',opC:'#ec4899',ca:{1:{ev:151,mal:12,wrn:29,auto:10},2:{ev:74,mal:7,wrn:9,auto:3},3:{ev:96,mal:8,wrn:16,auto:7}},slvH:[4.21,4.19,4.27,4.7,4.23,4.2,4.25,4.75,4.24,4.16,4.17,4.25],setP:[{n:'CV giới hạn',v:'4.50 %'},{n:'Mức đầy',v:'1575 m'}],curV:[{n:'Chi số cúi',v:'4.25 ktex',sp:[4.2,4.7,4.2,4.3,4.2,4.8,4.2,4.2,4.2,4.3]}],canD:[{n:140100,t:'28/02 15:40',k:4.250,cv:3.45}],errs:[{t:'17:00',s:'w',m:'Kiểm tra chi số cúi',c:'E0429'},{t:'14:30',s:'c',m:'IDF Đứt cúi',c:'E1553203'}]},
  {id:'TC19i 05',sh:'#05',ser:'100396_05',s:'run',eff:83,mal:33,wrn:41,ne:49,auto:16,mtbf:8.0,slv:4.227,std:.035,en:462,kw:10.1,ap:78,tp:80,sp:80,sProd:74,p7d:7.4,p24h:1.4,op:'Trần Văn B',opR:'VH ca A',opC:'#8b5cf6',ca:{1:{ev:184,mal:24,wrn:27,auto:10},2:{ev:21,mal:2,wrn:6,auto:0},3:{ev:60,mal:7,wrn:8,auto:6}},slvH:[4.24,4.21,4.23,4.27,4.24,4.25,4.14,4.23,4.24,4.22],setP:[{n:'CV giới hạn',v:'4.50 %'}],curV:[{n:'Chi số cúi',v:'4.22 ktex',sp:[4.2,4.2,4.2,4.3,4.2,4.2,4.2,4.2,4.2,4.2]}],canD:[],errs:[{t:'16:00',s:'c',m:'IDF Đứt cúi',c:'E1553203'}]},
  {id:'TC19i 06',sh:'#06',ser:'100396_06',s:'run',eff:86,mal:30,wrn:44,ne:44,auto:26,mtbf:10.2,slv:4.212,std:.039,en:478,kw:10.5,ap:80,tp:80,sp:80,sProd:79,p7d:7.8,p24h:1.5,op:'Phạm Văn D',opR:'Trưởng ca B',opC:'#f59e0b',ca:{1:{ev:149,mal:16,wrn:21,auto:13},2:{ev:94,mal:9,wrn:13,auto:7},3:{ev:64,mal:5,wrn:10,auto:6}},slvH:[4.23,4.19,4.23,4.24,4.17,4.19,4.22,4.18,4.25,4.19,4.17,4.26],setP:[],curV:[{n:'Chi số cúi',v:'4.19 ktex',sp:[4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2,4.2]}],canD:[],errs:[{t:'15:00',s:'c',m:'Kiểm tra chi số cúi',c:'E0429'}]},
  {id:'TC19i 07',sh:'#07',ser:'100396_07',s:'run',eff:80,mal:34,wrn:47,ne:53,auto:26,mtbf:10.3,slv:4.208,std:.047,en:485,kw:10.2,ap:76,tp:80,sp:80,sProd:72,p7d:7.2,p24h:1.4,op:'Phạm Văn D',opR:'Trưởng ca B',opC:'#f59e0b',ca:{1:{ev:173,mal:17,wrn:25,auto:10},2:{ev:35,mal:3,wrn:5,auto:1},3:{ev:141,mal:14,wrn:17,auto:15}},slvH:[4.24,4.25,4.21,4.13,4.23,4.17,4.15,4.18,4.26,4.26,4.15,4.17],setP:[],curV:[{n:'Chi số cúi',v:'4.17 ktex',sp:[4.2,4.3,4.2,4.1,4.2,4.2,4.2,4.2,4.3,4.2]}],canD:[],errs:[{t:'14:00',s:'c',m:'Kiểm tra chi số cúi',c:'E0429'}]},
  {id:'TC19i 08',sh:'#08',ser:'100396_08',s:'mnt',eff:62,mal:42,wrn:42,ne:49,auto:16,mtbf:6.6,slv:4.220,std:.050,en:389,kw:4.2,ap:0,tp:0,sp:80,sProd:0,p7d:5.8,p24h:0.6,op:'Lê Thị C',opR:'VH ca A',opC:'#ec4899',ca:{1:{ev:176,mal:31,wrn:27,auto:11},2:{ev:56,mal:7,wrn:7,auto:1},3:{ev:46,mal:4,wrn:8,auto:4}},slvH:[4.24,4.28,4.15,4.27,4.21,4.18,4.28,4.17,4.25,4.15,4.2,4.29],setP:[],curV:[],canD:[],errs:[{t:'18:00',s:'c',m:'Mạch an toàn bị ngắt',c:'E0380'},{t:'16:00',s:'c',m:'Kiểm tra áp suất hút',c:'E1651507'}]},
  {id:'TC19i 09',sh:'#09',ser:'100396_09',s:'warn',eff:75,mal:43,wrn:47,ne:44,auto:29,mtbf:8.1,slv:4.218,std:.051,en:471,kw:9.5,ap:72,tp:80,sp:80,sProd:65,p7d:6.9,p24h:1.2,op:'Hoàng Văn E',opR:'VH ca B',opC:'#10b981',ca:{1:{ev:151,mal:22,wrn:23,auto:11},2:{ev:104,mal:9,wrn:12,auto:6},3:{ev:93,mal:12,wrn:12,auto:12}},slvH:[4.18,4.19,4.18,4.23,4.3,4.22,4.19,4.34,4.21,4.13,4.18,4.24],setP:[],curV:[{n:'Chi số cúi',v:'4.24 ktex',sp:[4.2,4.2,4.2,4.2,4.3,4.2,4.2,4.3,4.2,4.1]}],canD:[],errs:[{t:'18:30',s:'c',m:'IDF Đứt cúi',c:'E1553203'},{t:'17:00',s:'c',m:'IDF Đứt cúi',c:'E1553203'},{t:'15:30',s:'c',m:'IDF Đứt cúi',c:'E1553203'}]},
  {id:'TST5 01',sh:'T01',ser:'TST5_01',s:'off',eff:0,mal:0,wrn:1,ne:0,auto:4,mtbf:0,slv:0,std:0,en:45,kw:1.2,ap:0,tp:0,sp:0,sProd:0,p7d:0,p24h:0,op:'Hoàng Văn E',opR:'VH ca B',opC:'#10b981',ca:{1:{ev:2,mal:0,wrn:0,auto:0},2:{ev:6,mal:0,wrn:0,auto:1},3:{ev:7,mal:0,wrn:1,auto:3}},slvH:[],setP:[],curV:[],canD:[],errs:[]},
];
const SN={run:'Đang chạy',err:'Sự cố',warn:'Cảnh báo',mnt:'Bảo trì',off:'Tắt'};
const SC={run:'ch-r',err:'ch-e',warn:'ch-w',mnt:'ch-m',off:'ch-o'};
const SM={run:'sr',err:'se',warn:'sw',mnt:'sm',off:'so'};

/* ═══ 26 ĐIỂM THIẾT LẬP — Master List ═══ */
const SP_ALL=[
  {id:1, n:'Giá trị CV giới hạn',                              v:'5.00',   u:'%'},
  {id:2, n:'Tốc độ ra cúi',                                     v:'317.00', u:'m/min'},
  {id:3, n:'Kéo dài tổng của bộ kéo dài',                       v:'98.50',  u:''},
  {id:4, n:'Tốc độ mui',                                         v:'380',    u:'mm/min'},
  {id:5, n:'Kéo dài chính',                                      v:'147.00', u:''},
  {id:6, n:'Cự ly kéo dài chính (B)',                            v:'48.0',   u:'mm'},
  {id:7, n:'Điểm kéo dài chính',                                 v:'0.68',   u:''},
  {id:8, n:'Giá trị cài đặt chu kỳ bảo dưỡng 1',               v:'2000',   u:'h'},
  {id:9, n:'Giá trị cài đặt chu kỳ bảo dưỡng 2',               v:'4000',   u:'h'},
  {id:10,n:'Giá trị cài đặt chu kỳ bảo dưỡng 3',               v:'8000',   u:'h'},
  {id:11,n:'Bảo trì, giá trị đặt trước suốt trên',             v:'500',    u:'h'},
  {id:12,n:'Điều chỉnh dao bằng PMS-M',                         v:'3.00',   u:'°'},
  {id:13,n:'Giá trị đặt trước chu kỳ bảo trì định kỳ hàng tháng',v:'30',  u:'ngày'},
  {id:14,n:'Áp suất danh định của DFK',                         v:'260',    u:'Pa'},
  {id:15,n:'Chi số cúi danh định',                               v:'4.21',   u:'ktex'},
  {id:16,n:'Khoảng kéo dài khu sau',                             v:'42.0',   u:'mm'},
  {id:17,n:'Tốc độ thay thùng',                                  v:'80.00',  u:'m/min'},
  {id:18,n:'Chiều dài đầy của thùng cúi',                       v:'1715',   u:'m'},
  {id:19,n:'Tốc độ thùng lớn',                                   v:'520',    u:'1/min'},
  {id:20,n:'Trọng lượng đầy của thùng cúi',                     v:'32.5',   u:'kg'},
  {id:21,n:'Cự li chải thùng lớn / Thùng con',                  v:'0.18',   u:'mm'},
  {id:22,n:'Cự li chải thùng lớn / Mui',                        v:'0.20',   u:'mm'},
  {id:23,n:'Cự li chải thùng lớn / Trục gai',                   v:'0.25',   u:'mm'},
  {id:24,n:'Cự li chải Thùng lớn / MTT (phía thùng con)',       v:'0.15',   u:'mm'},
  {id:25,n:'Cự li chải Thùng lớn / MTT (phía trục gai)',        v:'0.15',   u:'mm'},
  {id:26,n:'Bánh răng thay đổi KW / IDF W1',                    v:'Z=28',   u:''},
];
// Default: 9 key setpoints shown
const SP_DEFAULT=new Set([1,2,4,5,12,14,15,17,19]);
let spVisible=new Set(SP_DEFAULT);
let spBackup=new Set(spVisible);
let spEditMode=false;

/* ═══ 76 GIÁ TRỊ HIỆN THỜI — Master List ═══ */
const CV_ALL=[
  {id:1, n:'Giá trị CV đoạn 1 mét'},
  {id:2, n:'Vải dệt CV'},
  {id:3, n:'Nhiệt độ thùng lớn'},
  {id:4, n:'Tốc độ ra cúi'},
  {id:5, n:'Áp suất thực tế trên DFK'},
  {id:6, n:'Độ lệch kéo dài'},
  {id:7, n:'Kéo dài V4'},
  {id:8, n:'Kéo dài tổng của bộ kéo dài'},
  {id:9, n:'Hiệu suất'},
  {id:10,n:'Tốc độ mui'},
  {id:11,n:'Khuyến cáo cự ly thùng lớn / MTT (thùng con)'},
  {id:12,n:'Khuyến cáo cự ly thùng lớn / MTT (trục gai)'},
  {id:13,n:'Cự li khuyến nghị Thùng lớn / Thùng con'},
  {id:14,n:'Cự li khuyến nghị Thùng lớn / Mui'},
  {id:15,n:'Cự li khuyến nghị Thùng lớn / Trục gai'},
  {id:16,n:'Giá trị cân bằng ICFD'},
  {id:17,n:'Công suất chạy không tải'},
  {id:18,n:'Mép trái'},
  {id:19,n:'Nhiệt độ của bộ điều khiển máy'},
  {id:20,n:'Trạng thái gia nhiệt máy'},
  {id:21,n:'Thời gian vận hành của máy'},
  {id:22,n:'Thời gian sản xuất của máy'},
  {id:23,n:'Trọng lượng sản lượng của máy'},
  {id:24,n:'Kéo dài chính'},
  {id:25,n:'Nhiệt độ bên ngoài máy'},
  {id:26,n:'Bộ đếm chu kỳ bảo dưỡng 1 giờ'},
  {id:27,n:'Bộ đếm chu kỳ bảo dưỡng 2 giờ'},
  {id:28,n:'Bộ đếm chu kỳ bảo dưỡng 3 giờ'},
  {id:29,n:'Bảo trì, bộ đếm giờ suốt trên'},
  {id:30,n:'Điều chỉnh dao bằng PMS-M'},
  {id:31,n:'Bộ đếm giờ chu kỳ bảo trì định kỳ hàng tháng'},
  {id:32,n:'Điểm kết'},
  {id:33,n:'Góc lệch Phi của pha'},
  {id:34,n:'Điện'},
  {id:35,n:'Tần số đường dây điện'},
  {id:36,n:'Sản lượng'},
  {id:37,n:'Sản lượng thùng lớn'},
  {id:38,n:'Tốc độ trục cán'},
  {id:39,n:'Thay đổi nhiệt độ tương đối bên trái'},
  {id:40,n:'Thay đổi nhiệt độ tương đối bên phải'},
  {id:41,n:'Mép phải'},
  {id:42,n:'Mảnh vỏ hạt'},
  {id:43,n:'Nhiệt độ lá chắn trái'},
  {id:44,n:'Nhiệt độ lá chắn phải'},
  {id:45,n:'Độ lệch cúi'},
  {id:46,n:'Công suất biểu kiến'},
  {id:47,n:'Đầy thùng cúi (số mét còn lại)'},
  {id:48,n:'Vạch quang phổ'},
  {id:49,n:'Tốc độ thùng lớn'},
  {id:50,n:'Tốc độ thùng lớn'},
  {id:51,n:'Tốc độ trục gai 1'},
  {id:52,n:'Trạng thái'},
  {id:53,n:'Lưu lại thống kê'},
  {id:54,n:'Điểm dày (>15 %)'},
  {id:55,n:'Tổng bề rộng làm việc'},
  {id:56,n:'Tạp chất'},
  {id:57,n:'Điện áp RMS pha A'},
  {id:58,n:'Điện áp RMS pha B'},
  {id:59,n:'Điện áp RMS pha C'},
  {id:60,n:'Bề rộng làm việc - Điểm Nep'},
  {id:61,n:'Trục cấp DFK'},
  {id:62,n:'Đã lựa chọn nguyên vật liệu'},
  {id:63,n:'Bề rộng làm việc - Vỏ hạt'},
  {id:64,n:'Bề rộng làm việc - tạp chất'},
  {id:65,n:'Cự li chải thùng lớn / Thùng con'},
  {id:66,n:'Cự li chải thùng lớn / Mui'},
  {id:67,n:'Chi số cúi'},
  {id:68,n:'Tốc độ ra cúi'},
  {id:69,n:'Cự li chải thùng lớn / Trục gai'},
  {id:70,n:'Cự li chải Thùng lớn / MTT (phía thùng con)'},
  {id:71,n:'Cự li chải Thùng lớn / MTT (phía trục gai)'},
  {id:72,n:'Giá trị cân bằng của CCD'},
  {id:73,n:'RMS hiện tại pha A'},
  {id:74,n:'RMS hiện tại pha B'},
  {id:75,n:'RMS hiện tại pha C'},
  {id:76,n:'Giá trị CV'},
];
// Default current values to show (matching the 5 from original curV)
const CV_DEFAULT=new Set([4,5,9,47,49,67]);
let cvVisible=new Set(CV_DEFAULT);
let cvBackup=new Set(cvVisible);
let cvEditMode=false;
const HR=[19,2,15,18,4,5,13,23,28,20,13,9,29,39,5,17,17,5,1,9,9,0,7,0];
const PAGES=[
  {id:'overview',icon:'📊',label:'Tổng quan',title:'Tổng Quan Hiệu Suất Vận Hành',crumb:'Dashboard → Realtime Overview'},
  {id:'log',icon:'📋',label:'Nhật ký',title:'Nhật Ký Hoạt Động',crumb:'Dashboard → Activity Log'},
  {id:'shift',icon:'👥',label:'Quản lý Ca',title:'Quản Lý 3 Ca Làm Việc',crumb:'Dashboard → Shift Management'},
  {id:'report',icon:'📥',label:'Báo cáo',title:'Xuất Báo Cáo',crumb:'Reports → Export'},
];

let currentShift = 1;
let selectedMachines = new Set(M.map((_,i)=>i)); // all selected by default
const $=id=>document.getElementById(id);
const ec=v=>v>=85?'var(--ok)':v>=70?'var(--wn)':'var(--ng)';

/* ═══ THEME ═══ */
function setTheme(t){
  document.documentElement.setAttribute('data-theme',t);
  $('btnDark').classList.toggle('on',t==='dark');
  $('btnLight').classList.toggle('on',t==='light');
}

/* ═══ NAV ═══ */
function renderNav(){
  $('navArea').innerHTML=PAGES.map((p,i)=>`<div class="nv${i===0?' on':''}" onclick="goPage('${p.id}',this)" data-t="${p.title}" data-c="${p.crumb}"><div class="nv-i">${p.icon}</div><div class="nv-l">${p.label}</div></div>`).join('');
}
function goPage(id,el){
  document.querySelectorAll('.nv').forEach(n=>n.classList.remove('on'));el.classList.add('on');
  $('pgT').textContent=el.dataset.t;$('pgC').textContent=el.dataset.c;
  renderPage(id);$('cntArea').scrollTop=0;
}
function renderPage(id){const c=$('cntArea');switch(id){case'overview':c.innerHTML=pgOverview();break;case'log':c.innerHTML=pgLog();break;case'shift':c.innerHTML=pgShift();break;case'report':c.innerHTML=pgReport();break;}}

/* ═══ TOOLBAR — Shift Pills ═══ */
function pickShift(n,el){
  currentShift=n;
  document.querySelectorAll('.sp').forEach(b=>b.classList.remove('on'));
  el.classList.add('on');
  updateFilterSummary();
  renderPage('overview');
}

/* ═══ TOOLBAR — Machine Pills (now inline in overview) ═══ */
function renderMachinePills(){
  // Pills are now rendered inline in pgOverview, no external element needed
}

function toggleMachine(i,page){
  if(selectedMachines.has(i)){
    if(selectedMachines.size<=1) return;
    selectedMachines.delete(i);
  } else {
    selectedMachines.add(i);
  }
  goPageId(page||'overview');
}

function toggleAllMachines(page){
  if(selectedMachines.size===M.length) return;
  selectedMachines=new Set(M.map((_,i)=>i));
  goPageId(page||'overview');
}

/* ═══ TOOLBAR — Filter Summary ═══ */
function updateFilterSummary(){
  // Summary is now rendered inline in pgOverview
}

function applyFilter(){
  renderPage('overview');
}
function resetFilter(){
  currentShift=1;
  selectedMachines=new Set(M.map((_,i)=>i));
  renderPage('overview');
}

function onShiftChange(){}

/* ═══ PAGE-SPECIFIC FILTER STATES ═══ */
let logSevFilter = 'all';  // all | c | w | i
let staffFilter = 'all';
const STAFF=[
  {n:'Nguyễn Văn A',r:'Trưởng ca A',c:'#3b82f6',ca:[1,3],m:['#01','#02','#03']},
  {n:'Trần Văn B',r:'VH ca A',c:'#8b5cf6',ca:[1],m:['#04','#05','#06']},
  {n:'Lê Thị C',r:'VH ca A',c:'#ec4899',ca:[1],m:['#07','#08','#09']},
  {n:'Phạm Văn D',r:'Trưởng ca B',c:'#f59e0b',ca:[2,3],m:['#01','#03','#06','#07']},
  {n:'Hoàng Văn E',r:'VH ca B',c:'#10b981',ca:[2,3],m:['#02','#04','#05']},
  {n:'Đỗ Văn F',r:'VH ca B',c:'#f43f5e',ca:[2],m:['#08','#09']},
  {n:'Vũ Minh G',r:'KT Điện',c:'#6366f1',ca:[1,2,3],m:['NM']},
  {n:'Bùi Quang H',r:'KT Cơ khí',c:'#0ea5e9',ca:[1,2,3],m:['IDF']},
];

function goPageId(id){
  const c=$('cntArea');
  switch(id){case'overview':c.innerHTML=pgOverview();break;case'log':c.innerHTML=pgLog();break;case'shift':c.innerHTML=pgShift();break;case'report':c.innerHTML=pgReport();break;}
  c.scrollTop=0;
}

/* ═══ SHARED FILTER BAR ═══ */
function buildFilterBar(page){
  const sDots=['var(--t3)','var(--ok)','var(--in)','var(--pu)'];
  const sLbls=['Tất cả','Ca 1 06-14h','Ca 2 14-22h','Ca 3 22-06h'];
  const scM={run:'sr',err:'se',warn:'sw',mnt:'sm',off:'so'};

  let row1=`<div class="ov-f-row">
    <span class="fb-icon">📅</span>
    <div class="fb-group"><span class="fb-label">Từ</span><input type="date" class="fb-input" value="2026-02-27"></div>
    <div class="fb-group"><span class="fb-label">Đến</span><input type="date" class="fb-input" value="2026-02-28"></div>
    <div class="fb-sep"></div>
    <span class="fb-icon">🕐</span>
    <div class="shift-pills">${[0,1,2,3].map(i=>`<button class="sp${currentShift===i?' on':''}" onclick="currentShift=${i};goPageId('${page}')"><span class="sp-dot" style="background:${sDots[i]}"></span>${sLbls[i]}</button>`).join('')}</div>
    <div class="fb-sep"></div>
    <button class="fb-btn primary" onclick="goPageId('${page}')">🔍 Lọc</button>
    <button class="fb-btn" onclick="currentShift=1;selectedMachines=new Set(M.map((_,i)=>i));logSevFilter='all';staffFilter='all';goPageId('${page}')">↻ Reset</button>
    <div style="flex:1"></div>
    <button class="fb-btn export" onclick="exportExcel()">📥 Excel</button>
  </div>`;

  // Page-specific extras for row 2
  let extras='';
  if(page==='log'){
    extras=`<div class="fb-sep"></div><span class="fb-label">Mức độ</span><div class="shift-pills">
      <button class="sp${logSevFilter==='all'?' on':''}" onclick="logSevFilter='all';goPageId('log')"><span class="sp-dot" style="background:var(--t3)"></span>Tất cả</button>
      <button class="sp${logSevFilter==='c'?' on':''}" onclick="logSevFilter='c';goPageId('log')"><span class="sp-dot" style="background:var(--ng)"></span>Lỗi</button>
      <button class="sp${logSevFilter==='w'?' on':''}" onclick="logSevFilter='w';goPageId('log')"><span class="sp-dot" style="background:var(--wn)"></span>Cảnh báo</button>
      <button class="sp${logSevFilter==='i'?' on':''}" onclick="logSevFilter='i';goPageId('log')"><span class="sp-dot" style="background:var(--in)"></span>Thông tin</button>
    </div>`;
  }
  if(page==='shift'){
    extras=`<div class="fb-sep"></div><span class="fb-label">Nhân viên</span>
    <select class="fb-select" onchange="staffFilter=this.value;goPageId('shift')">
      <option value="all"${staffFilter==='all'?' selected':''}>Tất cả nhân sự</option>
      ${STAFF.map(s=>`<option value="${s.n}"${staffFilter===s.n?' selected':''}>${s.n}</option>`).join('')}
    </select>`;
  }

  let row2=`<div class="ov-f-row">
    <span class="fb-icon">🏭</span><span class="fb-label">Máy</span>
    <div class="machine-pills">${
      `<button class="mp${selectedMachines.size===M.length?' on':''}" onclick="selectedMachines=new Set(M.map((_,i)=>i));goPageId('${page}')">✦ Tất cả</button>`+
      M.map((m,i)=>{const on=selectedMachines.has(i);return`<button class="mp${on?' on s-'+m.s:''}" onclick="toggleMachine(${i},'${page}')"><span class="mp-dot ${scM[m.s]}"></span>${m.sh}</button>`;}).join('')
    }</div>
    ${extras}
    ${selectedMachines.size<M.length?`<div style="margin-left:auto"><span class="fs-tag">🏭 ${selectedMachines.size}/${M.length} máy</span></div>`:''}
  </div>`;

  return`<div class="ov-filter">${row1}${row2}</div>`;
}

/* ═══ GAUGE SVG HELPER ═══ */
function gaugeArc(pct,w=64,h=38){
  const gc=pct>=85?'var(--ok)':pct>=70?'var(--wn)':'var(--ng)';
  const ang=pct/100*180,rad=ang*Math.PI/180;
  const r=28,cx=w/2,cy=h;
  const x=cx+r*Math.cos(Math.PI-rad),y=cy-r*Math.sin(Math.PI-rad);
  return`<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><path d="M ${cx-r} ${cy} A ${r} ${r} 0 0 1 ${cx+r} ${cy}" fill="none" stroke="var(--bd-h)" stroke-width="7" stroke-linecap="round"/><path d="M ${cx-r} ${cy} A ${r} ${r} 0 ${ang>180?1:0} 1 ${x.toFixed(1)} ${y.toFixed(1)}" fill="none" stroke="${gc}" stroke-width="7" stroke-linecap="round"/></svg>`;
}
function spark(data,w=56,h=20){
  if(!data||!data.length)return'';
  const mx=Math.max(...data),mn=Math.min(...data),r=mx-mn||1;
  const pts=data.map((v,i)=>`${i/(data.length-1)*w},${h-(v-mn)/r*h}`).join(' ');
  return`<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" style="width:${w}px;height:${h}px"><polyline points="${pts}" fill="none" stroke="var(--in)" stroke-width="1.5" stroke-linecap="round"/></svg>`;
}

/* ═══ PAGE: OVERVIEW ═══ */
function pgOverview(){
  const sd=SHIFT_DATA[currentShift];
  const shLabel=currentShift===0?'Tất cả':'Ca '+currentShift;
  const filteredM=M.filter((_,i)=>selectedMachines.has(i));
  const filteredTC=filteredM.filter(m=>m.id!=='TST5 01');

  // Recalculate KPIs for filtered machines
  const totalMal=filteredTC.reduce((s,m)=>s+m.mal,0);
  const totalWrn=filteredTC.reduce((s,m)=>s+m.wrn,0);
  const totalNe=filteredTC.reduce((s,m)=>s+m.ne,0);

  // === FILTER BAR ===
  const filterBar=buildFilterBar('overview');

  // 8 KPI boxes — REORDERED: Production first, Health second
  const kpis=`<div class="kpi-grid">
    <div class="kpi-box k-ok"><div class="kb-label"><div class="dot" style="background:var(--ok)"></div>Hiệu Suất ${shLabel}</div><div class="kb-value v-ok">${sd.eff}%</div><div class="kb-unit">availability</div></div>
    <div class="kpi-box k-ac"><div class="kb-label"><div class="dot" style="background:var(--ac)"></div>Sản Lượng ${shLabel}</div><div class="kb-value v-ac">${sd.prod.toLocaleString()} kg</div><div class="kb-unit">ước tính</div></div>
    <div class="kpi-box k-in"><div class="kb-label"><div class="dot" style="background:var(--in)"></div>UKG</div><div class="kb-value v-t1">${sd.ukg} <span style="font-size:14px">kWh/kg</span></div><div class="kb-unit">năng lượng / sản phẩm</div></div>
    <div class="kpi-box k-wn"><div class="kb-label"><div class="dot" style="background:var(--wn)"></div>Giá Điện</div><div class="kb-value v-t1">${sd.price.toLocaleString()} <span style="font-size:14px">đ/kWh</span></div><div class="kb-unit">đơn giá điện công nghiệp</div></div>
  </div>
  <div class="kpi-grid">
    <div class="kpi-box k-in"><div class="kb-label"><div class="dot" style="background:var(--in)"></div>Tổng Sự Kiện</div><div class="kb-value v-in">${sd.events.toLocaleString()}</div><div class="kb-unit">${shLabel}</div></div>
    <div class="kpi-box k-ng"><div class="kb-label"><div class="dot" style="background:var(--ng)"></div>Malfunction</div><div class="kb-value v-ng">${sd.mal}</div><div class="kb-unit">sự cố dừng máy</div></div>
    <div class="kpi-box k-wn"><div class="kb-label"><div class="dot" style="background:var(--wn)"></div>Warning</div><div class="kb-value v-wn">${sd.wrn}</div><div class="kb-unit">cảnh báo vận hành</div></div>
    <div class="kpi-box k-pu"><div class="kb-label"><div class="dot" style="background:var(--pu)"></div>No Entry</div><div class="kb-value v-pu">${sd.ne}</div><div class="kb-unit">sự kiện bị chặn</div></div>
  </div>`;

  // Machine Cards — SIMPLIFIED: 4 key metrics only
  const fleet=`<div class="sec"><div class="sh"><div class="st">Trạng thái đội máy${selectedMachines.size<M.length?' (đã lọc '+selectedMachines.size+'/'+M.length+')':''}</div><div class="tg">Click xem chi tiết</div></div>
  <div class="fleet">${filteredM.map((m)=>{
    const idx=M.indexOf(m);
    const efc=ec(m.eff);
    return`<div class="mc ${SM[m.s]}" onclick="openDetail(${idx})">
      <div class="mc-head"><div><div class="mc-name">${m.sh}</div><div class="mc-model">${m.id.split(' ')[0]}</div></div><span class="chip ${SC[m.s]}">${SN[m.s]}</span></div>
      <div class="mc-gauge">${gaugeArc(m.eff)}<div><div class="mc-pct" style="color:${efc}">${m.eff}%</div><div class="mc-pct-lbl">Hiệu suất</div></div></div>
      <div class="mc-stats">
        <div class="mc-st"><div class="mc-st-l">Sản lượng</div><div class="mc-st-v">${m.ap} kg/h</div></div>
        <div class="mc-st"><div class="mc-st-l">Lỗi</div><div class="mc-st-v" style="color:${m.mal>35?'var(--ng)':m.mal>25?'var(--wn)':'var(--ok)'}">${m.mal}</div></div>
      </div>
      <div class="mc-bar"><div class="mc-bar-f" style="width:${m.eff}%;background:${efc}"></div></div>
      <div class="mc-foot"><div class="mc-op"><div class="mc-av" style="background:${m.opC}">${m.op.split(' ').pop()[0]}</div>${m.op.split(' ').slice(-2).join(' ')}</div><span style="font:500 9px var(--fm);color:var(--t3)">${m.en} kWh</span></div>
    </div>`;}).join('')}</div></div>`;

  return filterBar+kpis+fleet;
}

/* ═══ PAGE: LOG ═══ */
function pgLog(){
  const filteredM=M.filter((_,i)=>selectedMachines.has(i));
  let all=filteredM.flatMap(m=>m.errs.map(e=>({...e,machine:m.sh}))).sort((a,b)=>b.t.localeCompare(a.t));
  if(logSevFilter!=='all') all=all.filter(e=>e.s===logSevFilter);
  const cntC=all.filter(e=>e.s==='c').length, cntW=all.filter(e=>e.s==='w').length, cntI=all.filter(e=>e.s==='i').length;

  return buildFilterBar('log')+`
  <div class="sec" style="margin-top:14px"><div class="sh"><div class="st">Nhật ký sự kiện — Tổng hợp</div><div class="tg">${all.length} sự kiện</div></div>
  <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-bottom:14px">
    <div class="kpi-box k-ng"><div class="kb-label"><div class="dot" style="background:var(--ng)"></div>Lỗi nghiêm trọng</div><div class="kb-value v-ng">${cntC}</div></div>
    <div class="kpi-box k-wn"><div class="kb-label"><div class="dot" style="background:var(--wn)"></div>Cảnh báo</div><div class="kb-value v-wn">${cntW}</div></div>
    <div class="kpi-box k-in"><div class="kb-label"><div class="dot" style="background:var(--in)"></div>Thông tin</div><div class="kb-value v-in">${cntI}</div></div>
  </div>
  <div class="ins"><div class="ins-i">📋</div><div class="ins-b">
    ${logSevFilter==='all'?'Nhật ký tổng hợp từ tất cả máy.':logSevFilter==='c'?'Đang lọc: <span class="bad">chỉ lỗi nghiêm trọng</span>.':logSevFilter==='w'?'Đang lọc: <span class="hl">chỉ cảnh báo</span>.':'Đang lọc: chỉ thông tin.'}
    ${selectedMachines.size<M.length?' Đã lọc <span class="hl">'+selectedMachines.size+'/'+M.length+' máy</span>.':''}
    <span class="bad">IDF Đứt cúi</span> là lỗi lặp nhiều nhất. Peak: <span class="hl">12h-14h</span>.
  </div></div>
  <div class="g2"><div class="cd"><div class="cd-h"><div class="cd-t">🚨 Sự kiện${logSevFilter!=='all'?' (đã lọc)':''}</div></div><div class="cd-b" style="max-height:400px;overflow-y:auto">
    ${all.length?all.map(e=>`<div class="er"><div class="er-t">${e.t}</div><div class="er-d ${e.s}"></div><div class="er-m">${e.m}</div><div style="font:600 9px var(--fm);color:var(--in);width:28px">${e.machine}</div><div class="er-c">${e.c}</div></div>`).join(''):'<div style="color:var(--t3);padding:20px;text-align:center;font:400 11px var(--fs)">Không có sự kiện phù hợp bộ lọc</div>'}
  </div></div>
  <div class="cd"><div class="cd-h"><div class="cd-t">📊 Phân bố lỗi theo giờ</div></div><div class="cd-b"><div class="vbs">${HR.map((v,i)=>{const p=v/39*100;const c=v>25?'var(--ng)':v>15?'var(--wn)':v>5?'var(--in)':'var(--t3)';return`<div class="vbc"><div class="vbw"><div class="vb" style="height:${Math.max(3,p)}%;background:${c}"><div class="vt" style="color:${c}">${v}</div></div></div><div class="vbl">${i<10?'0'+i:i}</div></div>`;}).join('')}</div></div></div></div></div>`;
}

/* ═══ PAGE: SHIFT ═══ */
function pgShift(){
  const allShifts=[
    {n:'Ca 1',t:'06:00 — 14:00',d:SHIFT_DATA[1],c:'var(--ok)',idx:1,staff:STAFF.filter(s=>s.ca.includes(1))},
    {n:'Ca 2',t:'14:00 — 22:00',d:SHIFT_DATA[2],c:'var(--in)',idx:2,staff:STAFF.filter(s=>s.ca.includes(2))},
    {n:'Ca 3',t:'22:00 — 06:00',d:SHIFT_DATA[3],c:'var(--pu)',idx:3,staff:STAFF.filter(s=>s.ca.includes(3))},
  ];
  // Filter shifts if specific shift selected
  const shifts=currentShift>0?allShifts.filter(s=>s.idx===currentShift):allShifts;
  // Filter staff
  const filteredStaff=staffFilter==='all'?STAFF:STAFF.filter(s=>s.n===staffFilter);

  return buildFilterBar('shift')+`
  <div class="sec" style="margin-top:14px"><div class="sh"><div class="st">Quản lý 3 ca — 7 ngày/tuần</div><div class="tg">${shifts.length} ca hiển thị${staffFilter!=='all'?' · lọc: '+staffFilter:''}</div></div>
  <div style="display:grid;grid-template-columns:${shifts.length===1?'1fr':'repeat('+shifts.length+',1fr)'};gap:12px">${shifts.map(s=>{
    const sStaff=staffFilter==='all'?s.staff:s.staff.filter(st=>st.n===staffFilter);
    return`<div class="cd"><div class="cd-h" style="border-left:3px solid ${s.c}"><div class="cd-t">${s.n}</div><div style="font:400 9px var(--fm);color:var(--t3)">${s.t}</div></div><div class="cd-b">
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:10px">
        <div class="kpm"><div class="kpm-l">Hiệu suất</div><div class="kpm-v" style="color:${s.c}">${s.d.eff}%</div></div>
        <div class="kpm"><div class="kpm-l">Sản lượng</div><div class="kpm-v" style="color:var(--ac)">${s.d.prod.toLocaleString()} kg</div></div>
        <div class="kpm"><div class="kpm-l">Malfunction</div><div class="kpm-v" style="color:var(--ng)">${s.d.mal}</div></div>
        <div class="kpm"><div class="kpm-l">Warning</div><div class="kpm-v" style="color:var(--wn)">${s.d.wrn}</div></div>
      </div>
      <div style="font:500 9px var(--fs);color:var(--t3);margin-bottom:6px">Nhân sự (${sStaff.length})</div>
      ${sStaff.map(p=>`<div class="per"><div class="per-av" style="background:${p.c}">${p.n.split(' ').pop()[0]}</div><div style="flex:1"><div class="per-n">${p.n}</div><div class="per-r">${p.r}</div></div><div style="display:flex;gap:2px;flex-wrap:wrap">${p.m.map(t=>`<span class="mtg">${t}</span>`).join('')}</div></div>`).join('')}
    </div></div>`;}).join('')}</div></div>

  ${staffFilter!=='all'?`<div class="ins"><div class="ins-i">👤</div><div class="ins-b">Đang xem nhân viên: <strong>${staffFilter}</strong> — ${filteredStaff[0]?.r||''}, phụ trách máy: ${filteredStaff[0]?.m.join(', ')||'—'}</div></div>`:''}`;
}

/* ═══ PAGE: REPORT ═══ */
function pgReport(){
  return`<div class="sec"><div class="sh"><div class="st">Xuất báo cáo Excel tự động</div></div>
  <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px">
    ${[{t:'Báo cáo Ngày',d:'Sản lượng, lỗi, hiệu suất theo ngày',icon:'📅',f:'daily'},{t:'Báo cáo Tuần',d:'Tổng hợp 7 ngày, so sánh ca',icon:'📆',f:'weekly'},{t:'Báo cáo Tháng',d:'KPI tháng, bảo trì, chi phí',icon:'🗓️',f:'monthly'}].map(r=>`
    <div class="cd" style="cursor:pointer" onclick="exportExcel('${r.f}')">
      <div class="cd-b" style="text-align:center;padding:24px 16px">
        <div style="font-size:28px;margin-bottom:8px">${r.icon}</div>
        <div style="font:600 13px var(--fs);color:var(--t1);margin-bottom:4px">${r.t}</div>
        <div style="font:400 10px var(--fs);color:var(--t3);margin-bottom:12px">${r.d}</div>
        <button class="fb-btn export" style="margin:0 auto;padding:6px 16px">📥 Tải Excel</button>
      </div>
    </div>`).join('')}
  </div></div>
  <div class="ins"><div class="ins-i">💡</div><div class="ins-b">Báo cáo được xuất theo template chuẩn, bao gồm: tổng sản lượng, hiệu suất OEE, thống kê lỗi, chi phí điện, và hiệu quả nhân sự theo ca.</div></div>`;
}

/* ═══ EXPORT EXCEL ═══ */
function exportExcel(type='daily'){
  let csv='Máy,Trạng thái,Hiệu suất %,Malfunction,Warning,MTBF,Chi số cúi,kWh,Vận hành\n';
  M.forEach(m=>{csv+=`${m.id},${SN[m.s]},${m.eff},${m.mal},${m.wrn},${m.mtbf},${m.slv||''},${m.en},${m.op}\n`;});
  const blob=new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8;'});
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);
  a.download=`CardingOS_${type}_${new Date().toISOString().slice(0,10)}.csv`;a.click();
}

/* ═══ MACHINE DETAIL ═══ */
let curMI=0,curDT='prod';

function openDetail(i){curMI=i;curDT='prod';$('detailOverlay').classList.add('open');renderDetail();}
function closeDetail(){$('detailOverlay').classList.remove('open')}

function renderDetail(){
  const m=M[curMI];
  $('dpTitle').textContent=m.id;
  $('dpSub').textContent=`Serial ${m.ser} · ${m.op} · ${m.opR}`;
  $('dpChip').innerHTML=`<span class="chip ${SC[m.s]}">${SN[m.s]}</span>`;
  $('dpTabs').innerHTML=['prod','qual'].map(t=>`<button class="dp-tab${t===curDT?' on':''}" onclick="curDT='${t}';this.parentElement.querySelectorAll('.dp-tab').forEach(b=>b.classList.remove('on'));this.classList.add('on');rdBody()">${{prod:'⚡ Sản lượng',qual:'🎯 Chất lượng'}[t]}</button>`).join('');
  rdBody();
}
function rdBody(){const m=M[curMI];$('dpBody').innerHTML=curDT==='prod'?dtProd(m):dtQual(m);}

function dtProd(m){
  const gc=ec(m.eff);

  // === SETPOINTS SECTION: 2 modes ===
  let spSection='';
  if(spEditMode){
    // EDIT MODE — checklist with value preview
    const spList=SP_ALL.map(sp=>{
      const on=spVisible.has(sp.id);
      return`<div class="sp-row${on?' checked':''}" onclick="toggleSP(${sp.id})">
        <div class="sp-cb${on?' on':''}"></div>
        <div class="sp-num">${sp.id}</div>
        <div class="sp-name">${sp.n}</div>
      </div>`;
    }).join('');

    spSection=`<div class="sp-panel">
      <div class="sp-head">
        <div><div class="sp-head-t">⚙️ Chọn điểm thiết lập hiển thị</div><div class="sp-head-sub">Đã chọn ${spVisible.size}/${SP_ALL.length}</div></div>
      </div>
      <div class="sp-th"><span></span><span>#</span><span>Kiểu giá trị</span></div>
      <div class="sp-list">${spList}</div>
      <div class="sp-actions">
        <button class="sp-btn default" onclick="spVisible=new Set(SP_DEFAULT);rdBody()">DEFAULT</button>
        <button class="sp-btn cancel" onclick="cancelSP()">HỦY</button>
        <button class="sp-btn save" onclick="saveSP()">LƯU</button>
      </div>
    </div>`;
  } else {
    // SAVED VIEW — vertical column cards: #, name, value
    const sel=SP_ALL.filter(sp=>spVisible.has(sp.id));
    spSection=`<div class="sp-panel">
      <div class="sp-head">
        <div><div class="sp-head-t">⚙️ Điểm thiết lập</div><div class="sp-head-sub">${sel.length} thông số đang hiển thị</div></div>
        <button class="sp-edit-btn" onclick="editSP()">✏️ Chỉnh sửa</button>
      </div>
      ${sel.length?`<div class="sp-saved">${sel.map(sp=>`<div class="sp-sv-row">
        <div class="sp-sv-name">${sp.n}</div>
        <div class="sp-sv-val">${sp.v}</div>
        <div class="sp-sv-unit">${sp.u}</div>
      </div>`).join('')}</div>`
      :'<div style="padding:20px 16px;text-align:center;color:var(--t3);font:400 11px var(--fs)">Chưa chọn thông số nào. Bấm "Chỉnh sửa" để chọn.</div>'}
    </div>`;
  }

  // === CURRENT VALUES SECTION: 2 modes ===
  let cvSection='';
  if(cvEditMode){
    const cvList=CV_ALL.map(cv=>{
      const on=cvVisible.has(cv.id);
      return`<div class="sp-row${on?' checked':''}" onclick="toggleCV(${cv.id})">
        <div class="sp-cb${on?' on':''}"></div>
        <div class="sp-num">${cv.id}</div>
        <div class="sp-name">${cv.n}</div>
      </div>`;
    }).join('');
    cvSection=`<div class="sp-panel" style="margin-top:14px">
      <div class="sp-head">
        <div><div class="sp-head-t">📈 Chọn giá trị hiện thời hiển thị</div><div class="sp-head-sub">Đã chọn ${cvVisible.size}/${CV_ALL.length}</div></div>
      </div>
      <div class="sp-th"><span></span><span>#</span><span>Kiểu giá trị</span></div>
      <div class="sp-list">${cvList}</div>
      <div class="sp-actions">
        <button class="sp-btn default" onclick="cvVisible=new Set(CV_DEFAULT);rdBody()">DEFAULT</button>
        <button class="sp-btn cancel" onclick="cancelCV()">HỦY</button>
        <button class="sp-btn save" onclick="saveCV()">LƯU</button>
      </div>
    </div>`;
  } else {
    const selCV=CV_ALL.filter(cv=>cvVisible.has(cv.id));
    const getCvData=(cv)=>m.curV.find(c=>c.n===cv.n)||null;
    cvSection=`<div class="sp-panel" style="margin-top:14px">
      <div class="sp-head">
        <div><div class="sp-head-t">📈 Giá trị hiện thời</div><div class="sp-head-sub">${selCV.length} thông số đang hiển thị</div></div>
        <button class="sp-edit-btn" onclick="editCV()">✏️ Chỉnh sửa</button>
      </div>
      ${selCV.length?`<div class="sp-saved">${selCV.map(cv=>{
        const d=getCvData(cv);
        return`<div class="sp-sv-row">
          <div class="sp-sv-name">${cv.n}</div>
          <div class="sp-sv-val">${d?d.v:'—'}</div>
          <div class="cv-spark">${d&&d.sp?spark(d.sp):''}</div>
        </div>`;
      }).join('')}</div>`
      :'<div style="padding:20px 16px;text-align:center;color:var(--t3);font:400 11px var(--fs)">Chưa chọn thông số nào. Bấm "Chỉnh sửa" để chọn.</div>'}
    </div>`;
  }

  return`
  <div style="display:grid;grid-template-columns:180px 1fr;gap:12px;margin-bottom:14px">
    <div class="cd"><div class="cd-h"><div class="cd-t">Hiệu suất</div></div><div class="cd-b" style="text-align:center">
      ${gaugeArc(m.eff,120,68)}
      <div style="font:800 22px var(--fm);color:${gc};margin-top:-2px">${m.eff}%</div>
      <div style="font:400 9px var(--fs);color:var(--t3)">Availability</div>
    </div></div>
    <div class="cd"><div class="cd-h"><div class="cd-t">Thông số sản xuất</div></div><div class="cd-b">
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:10px">
        ${[{l:'SL Thực tế AP',v:m.ap+'kg/h',c:m.ap>0?'var(--ok)':'var(--ng)'},{l:'SL Mục tiêu TP',v:m.tp+'kg/h',c:'var(--in)'},{l:'SP Thiết lập',v:m.sp+'kg/h',c:'var(--t1)'},{l:'Điện',v:m.kw+'kW',c:'var(--pu)'},{l:'SL ca hiện tại',v:m.sProd+'kg',c:'var(--ac)'},{l:'MTBF',v:m.mtbf,c:'var(--in)'}].map(k=>`<div class="kpm"><div class="kpm-l">${k.l}</div><div class="kpm-v" style="color:${k.c}">${k.v}</div></div>`).join('')}
      </div>
      <div style="border-top:1px solid var(--bd);padding-top:8px;display:flex;gap:20px">
        <div><div style="font:700 16px var(--fm);color:var(--in)">${m.p7d} t</div><div style="font:400 9px var(--fs);color:var(--t3)">7 ngày</div></div>
        <div><div style="font:700 16px var(--fm);color:var(--ac)">${m.p24h} t</div><div style="font:400 9px var(--fs);color:var(--t3)">24h</div></div>
      </div>
    </div></div>
  </div>

  ${spSection}

  ${cvSection}

  ${m.errs.length?`<div class="cd" style="margin-top:14px"><div class="cd-h"><div class="cd-t">🚨 Sự kiện gần nhất</div></div><div class="cd-b" style="max-height:200px;overflow-y:auto">${m.errs.map(e=>`<div class="er"><div class="er-t">${e.t}</div><div class="er-d ${e.s}"></div><div class="er-m">${e.m}</div><div class="er-c">${e.c}</div></div>`).join('')}</div></div>`:''}`;
}

function toggleSP(id){
  if(spVisible.has(id)) spVisible.delete(id); else spVisible.add(id);
  rdBody();
}
function saveSP(){
  spBackup=new Set(spVisible);
  spEditMode=false;
  rdBody();
}
function cancelSP(){
  spVisible=new Set(spBackup);
  spEditMode=false;
  rdBody();
}
function editSP(){
  spBackup=new Set(spVisible);
  spEditMode=true;
  rdBody();
}

/* CV (Current Values) functions */
function toggleCV(id){
  if(cvVisible.has(id)) cvVisible.delete(id); else cvVisible.add(id);
  rdBody();
}
function saveCV(){
  cvBackup=new Set(cvVisible);
  cvEditMode=false;
  rdBody();
}
function cancelCV(){
  cvVisible=new Set(cvBackup);
  cvEditMode=false;
  rdBody();
}
function editCV(){
  cvBackup=new Set(cvVisible);
  cvEditMode=true;
  rdBody();
}

function dtQual(m){
  const vals=m.slvH,tgt=4.20,ucl=4.35,lcl=4.10;
  return`
  <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:12px">
    ${[{l:'Chi số TB',v:m.slv?m.slv.toFixed(3):'—',c:'var(--in)'},{l:'Std Dev',v:m.std.toFixed(3),c:m.std>.08?'var(--ng)':'var(--wn)'},{l:'CV% limit',v:'4.50%',c:'var(--ac)'},{l:'Samples',v:m.slvH.length||'0',c:'var(--t1)'}].map(k=>`<div class="kpm"><div class="kpm-l">${k.l}</div><div class="kpm-v" style="color:${k.c}">${k.v}</div></div>`).join('')}
  </div>
  ${vals.length?`<div class="cd" style="margin-bottom:12px"><div class="cd-h"><div class="cd-t">📈 Dữ liệu thùng cúi — Biểu đồ xu hướng</div></div><div class="cd-b">
    <div style="display:flex;align-items:flex-end;gap:5px;height:60px;margin-bottom:8px">${vals.map(v=>{const h=((v-lcl)/(ucl-lcl)*100).toFixed(0);const col=Math.abs(v-tgt)>.08?'var(--ng)':Math.abs(v-tgt)>.04?'var(--wn)':'var(--ok)';return`<div style="flex:1;display:flex;flex-direction:column;align-items:center;height:100%"><div style="flex:1;width:100%;display:flex;align-items:flex-end;justify-content:center"><div style="width:75%;height:${h}%;background:${col};border-radius:2px 2px 0 0;opacity:.6" title="${v}ktex"></div></div><div style="font:500 7px var(--fm);color:var(--t3)">${v.toFixed(2)}</div></div>`;}).join('')}</div>
  </div></div>`:'<div style="color:var(--t3);font:400 11px var(--fs);margin-bottom:12px">Không có dữ liệu chi số cúi</div>'}
  ${m.canD.length?`<div class="cd"><div class="cd-h"><div class="cd-t">📋 Bảng dữ liệu thùng cúi</div></div><div class="cd-b"><table class="tb"><thead><tr><th>#</th><th>Số thùng</th><th>Ngày, Giờ</th><th style="text-align:right">Chi số [ktex]</th><th style="text-align:right">CV% [%]</th></tr></thead><tbody>${m.canD.map((c,i)=>`<tr><td style="font:500 9px var(--fm);color:var(--t3)">${i+1}</td><td style="font:600 11px var(--fm);color:var(--t1)">${c.n}</td><td style="color:var(--t3)">${c.t}</td><td style="font:600 11px var(--fm);color:var(--in);text-align:right">${c.k.toFixed(3)}</td><td style="font:600 11px var(--fm);color:var(--ac);text-align:right">${c.cv.toFixed(2)}</td></tr>`).join('')}</tbody></table></div></div>`:''}`;
}

/* ═══ INIT ═══ */
renderNav();renderPage('overview');
function tick(){const n=new Date();$('clk').textContent=n.toLocaleDateString('vi-VN',{day:'2-digit',month:'2-digit',year:'numeric'})+' '+n.toLocaleTimeString('vi-VN');}
tick();setInterval(tick,1000);