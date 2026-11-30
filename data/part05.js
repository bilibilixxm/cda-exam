window.CDA_PARTS = window.CDA_PARTS || {};
window.CDA_PARTS[5] = {
  "id": 5,
  "name": "业务数据的特征、处理与透视分析",
  "weight": 18,
  "summary": "来自 3 套 CDA Level I 模拟题的业务数据的特征、处理与透视分析题目。",
  "questions": [
    {
      "id": "M1-22",
      "type": "single",
      "topic": "数据处理 · 模拟题",
      "difficulty": 2,
      "stem": "在研究数据中，有一个变量“饮料类型”有4个水平“果汁”、“碳酸饮料”、“能量饮料”和“其他”，由于该变量的少量数据缺失，那么缺失值用哪种填充方式会比较好？",
      "options": [
        "均值",
        "中位数",
        "众数",
        "调和平均数"
      ],
      "answer": [
        2
      ],
      "explanation": "这是分类数据，只能用“众数”。",
      "images": [],
      "source": "模拟题 1",
      "sourceNo": 22,
      "sub": 0
    },
    {
      "id": "M1-23",
      "type": "single",
      "topic": "数据处理 · 模拟题",
      "difficulty": 2,
      "stem": "在进行缺失值填补时，若数据呈明显的偏态分布，则可考虑采用下列哪种方法？",
      "options": [
        "将存在缺失值的样本删除",
        "将存在缺失值的变量删除",
        "中位数填补",
        "均值填补"
      ],
      "answer": [
        2
      ],
      "explanation": "中位数不受具体数据分布的影响。",
      "images": [],
      "source": "模拟题 1",
      "sourceNo": 23,
      "sub": 0
    },
    {
      "id": "M1-25",
      "type": "single",
      "topic": "数据处理 · 模拟题",
      "difficulty": 2,
      "stem": "以下哪个函数用来返回当前的日期及时间？",
      "options": [
        "NOW",
        "TIM E",
        "DATE",
        "TIM ENOW"
      ],
      "answer": [
        0
      ],
      "explanation": "NOW函数用来返回当前的日期及时间信息。",
      "images": [],
      "source": "模拟题 1",
      "sourceNo": 25,
      "sub": 0
    },
    {
      "id": "M1-51",
      "type": "single",
      "topic": "数据处理 · 模拟题",
      "difficulty": 2,
      "stem": "透视分析就是维度对度量的汇总观测，关于汇总描述错误的是（）",
      "options": [
        "度量用来描述业务结果程度",
        "维度用来描述业务不同侧面",
        "汇总结果由维度、度量、汇总规则决定",
        "出度量的表称为维度表"
      ],
      "answer": [
        3
      ],
      "explanation": "汇总分析中事实表出度量值，所以D是错误描述。",
      "images": [],
      "source": "模拟题 1",
      "sourceNo": 51,
      "sub": 0
    },
    {
      "id": "M1-52",
      "type": "single",
      "topic": "数据处理 · 模拟题",
      "difficulty": 2,
      "stem": "数据透视分析是业务描述性分析中的重要方法之一，关于透视分析中维度概念描述错误的是（）",
      "options": [
        "业务观测角度",
        "多为文本型字段",
        "维度筛选度量",
        "度量筛选维度"
      ],
      "answer": [
        3
      ],
      "explanation": "维度筛选度量而度量被维度筛选，所以描述错误的是D。",
      "images": [],
      "source": "模拟题 1",
      "sourceNo": 52,
      "sub": 0
    },
    {
      "id": "M1-56",
      "type": "single",
      "topic": "数据处理 · 模拟题",
      "difficulty": 2,
      "stem": "在整合多表数据源进行横向合并操作时两表通过（）进行连接。",
      "options": [
        "公共字段",
        "主键",
        "维度字段",
        "度量字段"
      ],
      "answer": [
        0
      ],
      "explanation": "主键、维度字段以及度量字段与两表横向合并操作无关，两表通过公共字段进行连接，正确答案是A。",
      "images": [],
      "source": "模拟题 1",
      "sourceNo": 56,
      "sub": 0
    },
    {
      "id": "M1-58",
      "type": "single",
      "topic": "数据处理 · 模拟题",
      "difficulty": 2,
      "stem": "横向合并多表信息、完善数据源内容是利用表结构数据的重要方法之一，在横向合并两个数据表时的对应关系决定合并结果的什么？",
      "options": [
        "主附关系",
        "合并结果行数",
        "合并结果数据范围",
        "合并结果数据类型"
      ],
      "answer": [
        1
      ],
      "explanation": "表的合并行数是对应项乘积的结果，所以B是正确选项。",
      "images": [],
      "source": "模拟题 1",
      "sourceNo": 58,
      "sub": 0
    },
    {
      "id": "M1-59",
      "type": "single",
      "topic": "数据处理 · 模拟题",
      "difficulty": 2,
      "stem": "关于使用表结构数据时的注意点以下描述错误的是（）",
      "options": [
        "null值影响计算精度",
        "一个表中字段名不能重名",
        "不同字段记录行数可以不同",
        "不同表中记录可以合并在一起"
      ],
      "answer": [
        2
      ],
      "explanation": "表中所有字段记录行数相同，C是错误描述。",
      "images": [],
      "source": "模拟题 1",
      "sourceNo": 59,
      "sub": 0
    },
    {
      "id": "M1-60",
      "type": "single",
      "topic": "数据处理 · 模拟题",
      "difficulty": 2,
      "stem": "表结构数据分析工具不自己产生数据而是通过获取其他数据源数据进行分析，表结构数据分析工具获取其他数据源的方式是（）",
      "options": [
        "应用",
        "引用",
        "复制",
        "汇总"
      ],
      "answer": [
        1
      ],
      "explanation": "表结构数据分析工具通过ETL功能引用数据源数据，所以答案是B。",
      "images": [],
      "source": "模拟题 1",
      "sourceNo": 60,
      "sub": 0
    },
    {
      "id": "M1-61",
      "type": "single",
      "topic": "数据处理 · 模拟题",
      "difficulty": 2,
      "stem": "关于表结构数据使用及分析特征，描述错误的是（）",
      "options": [
        "可以引用多数据源数据",
        "可以进行单元格计算",
        "可以搭建多维数据环境",
        "可以合并不同表中不同字段信息"
      ],
      "answer": [
        1
      ],
      "explanation": "单元格计算是表格结构数据特征，所以描述错误的选项是B。",
      "images": [],
      "source": "模拟题 1",
      "sourceNo": 61,
      "sub": 0
    },
    {
      "id": "M1-62",
      "type": "single",
      "topic": "数据处理 · 模拟题",
      "difficulty": 2,
      "stem": "熟悉表结构数据特征是使用表结构数据的前提，以下不属于表结构数据特征的描述是（）",
      "options": [
        "表是由不同字段构成的",
        "表结构的第一行称为字段名",
        "表的第一行称为标题行",
        "不同字段的行数可以不同"
      ],
      "answer": [
        3
      ],
      "explanation": "表的数据结构是方形的，要求不同字段记录行数相同，所以答案是D。",
      "images": [],
      "source": "模拟题 1",
      "sourceNo": 62,
      "sub": 0
    },
    {
      "id": "M1-63",
      "type": "single",
      "topic": "数据处理 · 模拟题",
      "difficulty": 2,
      "stem": "理解主键的业务意义是使用表结构数据进行分析的前提，主键的业务意义指的是（）",
      "options": [
        "表的业务记录单位",
        "表的行识别符",
        "表中非主键字段的计算对象",
        "表的业务逻辑"
      ],
      "answer": [
        0
      ],
      "explanation": "B是主键的物理意义，C与D是错误描述，所以A是主键业务意义，是正确答案。",
      "images": [],
      "source": "模拟题 1",
      "sourceNo": 63,
      "sub": 0
    },
    {
      "id": "M1-64",
      "type": "single",
      "topic": "数据处理 · 模拟题",
      "difficulty": 2,
      "stem": "主键是表结构数据中重要概念之一，针对主键描述错误的是（）",
      "options": [
        "一个表只能有一个主键",
        "主键中不能有null值",
        "主键只能是一个字段",
        "主键中不能有重复值"
      ],
      "answer": [
        2
      ],
      "explanation": "由多个字段构成的主键称为多字段联合主键，所以C是错误描述。",
      "images": [],
      "source": "模拟题 1",
      "sourceNo": 64,
      "sub": 0
    },
    {
      "id": "M1-65",
      "type": "single",
      "topic": "数据处理 · 模拟题",
      "difficulty": 2,
      "stem": "理解表结构数据特征是使用表结构数据的前提，以下关于表结构数据特征描述正确的是（）",
      "options": [
        "一个表只能有一种数据类型",
        "字段中不能有null值",
        "一行记录只能有一种数据类型",
        "主键可以由多个字段构成"
      ],
      "answer": [
        3
      ],
      "explanation": "一个字段只能有一种数据类型，字段中可以出现null值，一行记录可以有不同数据类型，前三项都是错误的，所以描述正确的是D。",
      "images": [],
      "source": "模拟题 1",
      "sourceNo": 65,
      "sub": 0
    },
    {
      "id": "M1-66",
      "type": "single",
      "topic": "数据处理 · 模拟题",
      "difficulty": 2,
      "stem": "表结构是常用的数据组织结构，下面不属于表结构数据的引用参照对象的是（）",
      "options": [
        "字段",
        "记录",
        "单元格值",
        "数据表"
      ],
      "answer": [
        2
      ],
      "explanation": "表结构数据中不能引用单元格值，C是错误的。",
      "images": [],
      "source": "模拟题 1",
      "sourceNo": 66,
      "sub": 0
    },
    {
      "id": "M1-67",
      "type": "single",
      "topic": "数据处理 · 模拟题",
      "difficulty": 2,
      "stem": "表格结构数据先引用再计算，以下针对表格结构数据引用计算方式描述错误的是（）",
      "options": [
        "可以引用其他工作表中的单元格值进行计算",
        "单元格是基本引用、计算单位",
        "可以进行单元格区域与单元格区域间的计算",
        "不能引用其他工作簿中的单元格进行计算"
      ],
      "answer": [
        3
      ],
      "explanation": "可以引用其他工作不中的单元格，D描述是错误的。",
      "images": [],
      "source": "模拟题 1",
      "sourceNo": 67,
      "sub": 0
    },
    {
      "id": "M1-68",
      "type": "single",
      "topic": "数据处理 · 模拟题",
      "difficulty": 2,
      "stem": "电子表格工具中存在大量处理计算表格结构数据使用的函数，以下属于电子表格工具中文本函数的是",
      "options": [
        "date",
        "vlookup",
        "left",
        "count"
      ],
      "answer": [
        2
      ],
      "explanation": "left是从左侧取连续字符串的函数，是文本函数，所以答案是C。",
      "images": [],
      "source": "模拟题 1",
      "sourceNo": 68,
      "sub": 0
    },
    {
      "id": "M1-69",
      "type": "single",
      "topic": "数据处理 · 模拟题",
      "difficulty": 2,
      "stem": "在电子表格工具中引用Sheet2工作表中单元格方法正确的是（）",
      "options": [
        "Sheet2!B2",
        "Sheet2？B2",
        "Sheet2&B2",
        "\"Sheet2:B2\""
      ],
      "answer": [
        0
      ],
      "explanation": "工作表名+！+单元格地址是正确单元格引用方法，所以A是正确的。",
      "images": [],
      "source": "模拟题 1",
      "sourceNo": 69,
      "sub": 0
    },
    {
      "id": "M1-70",
      "type": "single",
      "topic": "数据处理 · 模拟题",
      "difficulty": 2,
      "stem": "在电子表格工具中可以使用公式引用数据，下面哪个引用公式写法是错误的？",
      "options": [
        "A:A",
        "B1:C17",
        "1:19:00",
        "A4:19"
      ],
      "answer": [
        3
      ],
      "explanation": "从单元格地址到单元格地址，不能从单元格地址到行号，所以D是错误的。",
      "images": [],
      "source": "模拟题 1",
      "sourceNo": 70,
      "sub": 0
    },
    {
      "id": "M1-71",
      "type": "single",
      "topic": "数据处理 · 模拟题",
      "difficulty": 2,
      "stem": "表格结构数据是应用与电子表格工具上的数据，以下不属于表格结构数据函数类型的是（）",
      "options": [
        "查找类函数",
        "数学类函数",
        "文本类函数",
        "筛选器类函数"
      ],
      "answer": [
        3
      ],
      "explanation": "D选项的筛选器类函数是PowerBI工具中DAX表达式使用的函数类型，是针对表结构数据进行计算的类别，所以是错误的。",
      "images": [],
      "source": "模拟题 1",
      "sourceNo": 71,
      "sub": 0
    },
    {
      "id": "M1-72",
      "type": "single",
      "topic": "数据处理 · 模拟题",
      "difficulty": 2,
      "stem": "表格结构数据是应用与电子表格工具上的数据，作为表格结构数据数据源描述错误的是（）",
      "options": [
        "主要来自数据库",
        "全部来自数据库",
        "部分来自数据文件",
        "部分来自数据仓库"
      ],
      "answer": [
        1
      ],
      "explanation": "数据库只是数据的主要来源之一而不是全部来源，所以B是错误的。",
      "images": [],
      "source": "模拟题 1",
      "sourceNo": 72,
      "sub": 0
    },
    {
      "id": "M1-73",
      "type": "single",
      "topic": "数据处理 · 模拟题",
      "difficulty": 2,
      "stem": "表格结构数据是业务工作中最为常见的数据类型，表格结构数据的基本引用单位是（）",
      "options": [
        "字段",
        "表",
        "单元格",
        "列表"
      ],
      "answer": [
        2
      ],
      "explanation": "表格结构数据引用的基本单位是单元格，答案是C。",
      "images": [],
      "source": "模拟题 1",
      "sourceNo": 73,
      "sub": 0
    },
    {
      "id": "M1-74",
      "type": "single",
      "topic": "数据处理 · 模拟题",
      "difficulty": 2,
      "stem": "电子表格工具是表格结构数据的载体，以下属于表格结构数据处理工具的是（）",
      "options": [
        "Numbers",
        "PowerBI",
        "MySQL",
        "Tableau"
      ],
      "answer": [
        0
      ],
      "explanation": "Numbers是苹果公司的电子表格工具，其余三项都是表结构分析工具，答案是A。",
      "images": [],
      "source": "模拟题 1",
      "sourceNo": 74,
      "sub": 0
    },
    {
      "id": "M1-93",
      "type": "multiple",
      "topic": "数据处理 · 模拟题",
      "difficulty": 3,
      "stem": "数据源中影响分析准确性的空值记录又叫做null值，关于null值描述正确的是（）",
      "options": [
        "计算机无法确保计算结果",
        "阅读者无法理解",
        "空值可能由前端系统非必填项产生",
        "空值行不能删除"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explanation": "null值可能由前端系统非必填项，如注册信息中的性别信息等产生，null值无法阅读者理解同时也无法被计算机正确识别使用。所以ABC是正确选项。",
      "images": [],
      "source": "模拟题 1",
      "sourceNo": 93,
      "sub": 0
    },
    {
      "id": "M1-94",
      "type": "multiple",
      "topic": "数据处理 · 模拟题",
      "difficulty": 3,
      "stem": "某电商订单表中的主键为订单号，根据业务常识判断不能存放于订单表中的字段是（）",
      "options": [
        "客户ID",
        "产品名称",
        "付费时间",
        "产品金额"
      ],
      "answer": [
        1,
        3
      ],
      "explanation": "一个订单中可能存在多个产品，所以存放产品名称字段会破坏主键约束。同样的产品金额也不可以，订单金额是没问题的。所以选BD。",
      "images": [],
      "source": "模拟题 1",
      "sourceNo": 94,
      "sub": 0
    },
    {
      "id": "M1-95",
      "type": "multiple",
      "topic": "数据处理 · 模拟题",
      "difficulty": 3,
      "stem": "连接汇总是计算业务指标常用的计算方式，连接汇总分析过程中应尽量遵守（）",
      "options": [
        "一表出维度",
        "一表出度量",
        "一对多的连接关系",
        "多对多的连接关系"
      ],
      "answer": [
        0,
        2
      ],
      "explanation": "为了保证连接后汇总结算的完整准确，需尽量使用一对多的连接关系，汇总时使用一表字段作为维度字段，所以正确答案是AC。",
      "images": [],
      "source": "模拟题 1",
      "sourceNo": 95,
      "sub": 0
    },
    {
      "id": "M1-96",
      "type": "multiple",
      "topic": "数据处理 · 模拟题",
      "difficulty": 3,
      "stem": "收集多源数据是进行数据分析工作中的重要步骤之一，以下可以成为表结构数据数据源的选项有哪些？",
      "options": [
        "CSV格式的数据文件",
        "数据库",
        "Excel文件",
        "网页数据"
      ],
      "answer": [
        0,
        1,
        2,
        3
      ],
      "explanation": "应用ETL功能可以导入所有选项中提及数据源中的数据到DW中作为表结构数据使用。",
      "images": [],
      "source": "模拟题 1",
      "sourceNo": 96,
      "sub": 0
    },
    {
      "id": "M1-97",
      "type": "multiple",
      "topic": "数据处理 · 模拟题",
      "difficulty": 3,
      "stem": "针对表格结构数据进行计算时使用的函数由哪些部分构成？",
      "options": [
        "操作符",
        "函数表达式",
        "参数",
        "返回值"
      ],
      "answer": [
        0,
        1,
        2,
        3
      ],
      "explanation": "操作符、函数表达式、参数、返回值都是表格结构数据中使用函数的构成部分。",
      "images": [],
      "source": "模拟题 1",
      "sourceNo": 97,
      "sub": 0
    },
    {
      "id": "M1-98",
      "type": "multiple",
      "topic": "数据处理 · 模拟题",
      "difficulty": 3,
      "stem": "表结构是数据分析中常用的数据结构，以下属于表结构分析工具的是",
      "options": [
        "DB2",
        "PowerBI",
        "Excel",
        "PPT"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explanation": "D选项PPT属于办公软件。",
      "images": [],
      "source": "模拟题 1",
      "sourceNo": 98,
      "sub": 0
    },
    {
      "id": "M1-101",
      "type": "single",
      "topic": "数据处理 · 模拟题",
      "difficulty": 2,
      "stem": "以下是某电商平台用于记录交易行为与交易详情信息的订单表与订单详情表，请根据表中信息回答以下问题：以上订单表与订单详情表间用于连接的公共字段应是（）",
      "options": [
        "两表的单号",
        "两表的客户ID",
        "单金额与产品金额",
        "没有公共字段"
      ],
      "answer": [
        0
      ],
      "explanation": "根据两表的业务意义、字段匹配特征以及字段对应关系综合考虑，应选择订单ID作为连接两表的公共字段使用。",
      "images": [
        "data/images/img_979545d3bc.png",
        "data/images/img_2be349e9e8.png"
      ],
      "source": "模拟题 1",
      "sourceNo": 101,
      "sub": 0
    },
    {
      "id": "M1-109-1",
      "type": "single",
      "topic": "数据处理 · 模拟题",
      "difficulty": 2,
      "stem": "假设某店1.1号的消费记录如下表 请问这天消费的会员数是多少？",
      "options": [
        "2",
        "3",
        "4",
        "5"
      ],
      "answer": [
        1
      ],
      "explanation": "能够统计会员编号的记录是三行，所以有三名会员消费。",
      "images": [
        "data/images/img_350aa6a2b3.png",
        "data/images/img_85b8914497.png",
        "data/images/img_2be349e9e8.png",
        "data/images/img_1fc7fd7a81.png"
      ],
      "source": "模拟题 1",
      "sourceNo": 109,
      "sub": 1
    },
    {
      "id": "M1-110-1",
      "type": "single",
      "topic": "数据处理 · 模拟题",
      "difficulty": 2,
      "stem": "假设某店1.1号的消费记录如下表 请问这天一共有多少人次消费？",
      "options": [
        "2",
        "3",
        "4",
        "5"
      ],
      "answer": [
        3
      ],
      "explanation": "这天共有五条消费记录，三名不重复会员有会员编号，还有两个非会员消费记录，所以最少消费人数在四人以上，复合条件的只有D选项。",
      "images": [
        "data/images/img_85b8914497.png",
        "data/images/img_350aa6a2b3.png",
        "data/images/img_1fc7fd7a81.png"
      ],
      "source": "模拟题 1",
      "sourceNo": 110,
      "sub": 1
    },
    {
      "id": "M1-130-1",
      "type": "single",
      "topic": "数据处理 · 模拟题",
      "difficulty": 2,
      "stem": "下图是某公司交易相关的各表连接关系，观察下图回答以下问题： 订单表与订单提成表是以交易行为为单位展开记录的数据表，产品表与区域表是围绕产品及区域维度展开记录信息的数据表，在数据库中可以将两表合并为一个表的是（）",
      "options": [
        "产品表与订单表",
        "区域表与订单提成表",
        "订单提成表与订单表",
        "产品表与区域表"
      ],
      "answer": [
        2
      ],
      "explanation": "订单表与订单提成表有相同主键订单ID，可以合并为一个表。",
      "images": [
        "data/images/img_6e5b637233.png",
        "data/images/img_b5dd801255.png",
        "data/images/img_1a010d7989.png"
      ],
      "source": "模拟题 1",
      "sourceNo": 130,
      "sub": 1
    },
    {
      "id": "M1-131-1",
      "type": "single",
      "topic": "数据处理 · 模拟题",
      "difficulty": 2,
      "stem": "下图是某公司交易相关的各表连接关系，观察下图回答以下问题： 用订单提成表中的销售人员字段筛选订单表中的订单金额字段，按照求和的汇总规则计算出赵大的订单金额合计值应为（）",
      "options": [
        "9000",
        "6000",
        "3000",
        "14000"
      ],
      "answer": [
        0
      ],
      "explanation": "订单提成与订单间通过产品表进行跨表筛选，使用类型二的筛选计算规则，赵大有销售过abcd四款产品，所以四款产品的订单金额合计是9000，所以正确选项是A。",
      "images": [
        "data/images/img_6e5b637233.png",
        "data/images/img_b5dd801255.png",
        "data/images/img_1a010d7989.png"
      ],
      "source": "模拟题 1",
      "sourceNo": 131,
      "sub": 1
    },
    {
      "id": "M1-132-1",
      "type": "single",
      "topic": "数据处理 · 模拟题",
      "difficulty": 2,
      "stem": "下图是某公司交易相关的各表连接关系，观察下图回答以下问题： 用订单提成表中的销售人员字段筛选订单表中的订单金额字段，按照求和的汇总规则如果想计算出赵大的订单金额合计值为7000的结果，关于有效连接路径的正确描述应是（）",
      "options": [
        "订单提成与订单表间的连接成为有效连接",
        "订单提成与区域表间的连接成为有效连接",
        "产品表与订单提成表间的连接成为有效连接",
        "订单提成筛选订单时无论有效连接为哪种都无法得到赵大订单金额合计值为7000的结 果"
      ],
      "answer": [
        0
      ],
      "explanation": "通过订单ID可以直接连接订单提成与订单表，进行筛选按照类型一的方式计算结果，赵大的金额为7000，所以选A。",
      "images": [
        "data/images/img_1a010d7989.png",
        "data/images/img_6e5b637233.png",
        "data/images/img_b5dd801255.png",
        "data/images/img_b081fb7580.png"
      ],
      "source": "模拟题 1",
      "sourceNo": 132,
      "sub": 1
    },
    {
      "id": "M2-1",
      "type": "single",
      "topic": "数据处理 · 模拟题",
      "difficulty": 2,
      "stem": "一个BI项目由多个不同步骤构成，不同步骤又对应不同功能的工具，以下不属于BI工具组成部分的是（）？",
      "options": [
        "ETL",
        "可视化工具",
        "DW",
        "DB"
      ],
      "answer": [
        3
      ],
      "explanation": "DB是BI项目之外的数据源。",
      "images": [],
      "source": "模拟题 2",
      "sourceNo": 1,
      "sub": 0
    },
    {
      "id": "M2-4",
      "type": "single",
      "topic": "数据处理 · 模拟题",
      "difficulty": 2,
      "stem": "分析人员通过BI报表对某家电厂商过去5年间、四种不同产品的销售额情况进行可视化展现，此时的可视化图表中包含（）种不同信息？",
      "options": [
        "40",
        "20",
        "240",
        "无法计算"
      ],
      "answer": [
        1
      ],
      "explanation": "5年*4种产品，共20种不同信息。",
      "images": [],
      "source": "模拟题 2",
      "sourceNo": 4,
      "sub": 0
    },
    {
      "id": "M2-5",
      "type": "single",
      "topic": "数据处理 · 模拟题",
      "difficulty": 2,
      "stem": "BI报表需要结合业务需求进行设计、分析、制作完成，在BI报表的设计阶段主要是将抽象的业务逻辑转化为具象的（）的过程。",
      "options": [
        "数据",
        "可视化图表",
        "维度和度量",
        "切片器"
      ],
      "answer": [
        2
      ],
      "explanation": "BI报表设计的核心内容是明确业务需求涉及到的维度与度量。",
      "images": [],
      "source": "模拟题 2",
      "sourceNo": 5,
      "sub": 0
    },
    {
      "id": "M2-6",
      "type": "single",
      "topic": "数据处理 · 模拟题",
      "difficulty": 2,
      "stem": "BI报表需要使用专业的BI分析工具制作完成，以下不属于BI分析工具的是（）？",
      "options": [
        "SPSS",
        "Tableau",
        "SmartBI",
        "PowerBI"
      ],
      "answer": [
        0
      ],
      "explanation": "spss属于统计分析工具，不是专业的BI分析工具。",
      "images": [],
      "source": "模拟题 2",
      "sourceNo": 6,
      "sub": 0
    },
    {
      "id": "M2-14",
      "type": "single",
      "topic": "数据处理 · 模拟题",
      "difficulty": 2,
      "stem": "在使用PowerBI处理数据时，可能会遇到这种情况，两张表中都记录了工号的编码，一张表中的字段名是“工号”，另一张表中的字段名是“员工工号”，如果要将两个表进行纵向追加，需要做的处理是（）？",
      "options": [
        "字段标准统一",
        "表连接",
        "异常数据处理",
        "重复数据处理"
      ],
      "answer": [
        0
      ],
      "explanation": "在PowerBI中，两张表中表述的含义是一致的字段，如果字段名不一致，需要进行统一化处理后才能根据这个字段进行追加。",
      "images": [],
      "source": "模拟题 2",
      "sourceNo": 14,
      "sub": 0
    },
    {
      "id": "M2-24",
      "type": "single",
      "topic": "数据处理 · 模拟题",
      "difficulty": 2,
      "stem": "下列选项不是业务分析中常用的透视规则的是（）？",
      "options": [
        "方差规则",
        "合计规则",
        "平均规则",
        "最大值规则"
      ],
      "answer": [
        0
      ],
      "explanation": "业务分析中常用的透视规则有五种，分别是合计规则、计数规则、平均规则、最大值规则、最小值规则。正确答案为A。",
      "images": [],
      "source": "模拟题 2",
      "sourceNo": 24,
      "sub": 0
    },
    {
      "id": "M2-32",
      "type": "single",
      "topic": "数据处理 · 模拟题",
      "difficulty": 2,
      "stem": "不适合用销量作为度量使用的是（）？",
      "options": [
        "汽车行业市场分析",
        "笔记本行业市场分析",
        "超市库存产品分析",
        "软件销售情况分析"
      ],
      "answer": [
        2
      ],
      "explanation": "销量一般适用于单位统一的业务场景，所以ABD单位统一，只有C超市库存产品单位不统一，所以C不适合用销量作为度量使用，正确答案选C。",
      "images": [],
      "source": "模拟题 2",
      "sourceNo": 32,
      "sub": 0
    },
    {
      "id": "M2-52",
      "type": "single",
      "topic": "数据处理 · 模拟题",
      "difficulty": 2,
      "stem": "理解字段的特点是使用表结构数据进行分析的前提，以下选项中能够进行去重计数规则计算的字段是（）？",
      "options": [
        "销量",
        "利润额",
        "城市",
        "重量"
      ],
      "answer": [
        2
      ],
      "explanation": "去重计数针对文本型字段，所以选C。",
      "images": [],
      "source": "模拟题 2",
      "sourceNo": 52,
      "sub": 0
    },
    {
      "id": "M2-53",
      "type": "single",
      "topic": "数据处理 · 模拟题",
      "difficulty": 2,
      "stem": "表格结构数据与表结构数据是进行分析时主要使用的结构化数据，在表结构数据下得到指标值结果描述正确的是（）？",
      "options": [
        "对表结构业务数据进行汇总计算",
        "前端系统导出",
        "IT人员提供",
        "前边都不对"
      ],
      "answer": [
        0
      ],
      "explanation": "将表结构数据进行字段整体的汇总计算可以求得指标结果，所以选A",
      "images": [],
      "source": "模拟题 2",
      "sourceNo": 53,
      "sub": 0
    },
    {
      "id": "M2-71",
      "type": "single",
      "topic": "数据处理 · 模拟题",
      "difficulty": 2,
      "stem": "在多个业务表连接构成的多维模型中，如果需要进行跨表筛选应满（）的逻辑。",
      "options": [
        "维度与主键是父子级关系",
        "维度与公共字段是父子级关系",
        "维度与度量是父子级关系",
        "度量与主键是父子级关系"
      ],
      "answer": [
        1
      ],
      "explanation": "跨表筛选应满足B的条件才能保证按照维度下汇总计算的度量的方式进行计算，所以选B。",
      "images": [],
      "source": "模拟题 2",
      "sourceNo": 71,
      "sub": 0
    },
    {
      "id": "M2-73",
      "type": "single",
      "topic": "数据处理 · 模拟题",
      "difficulty": 2,
      "stem": "以下字段来自描述某电商平台客户交易行为细节的订单详情表，其中可作为度量使用的字段是（）？",
      "options": [
        "客户名称",
        "产品类别",
        "省份",
        "购买数量"
      ],
      "answer": [
        3
      ],
      "explanation": "购买数量是交易行为结果，是数值型字段可用来进行透视计算，所以选D。",
      "images": [],
      "source": "模拟题 2",
      "sourceNo": 73,
      "sub": 0
    },
    {
      "id": "M2-86",
      "type": "multiple",
      "topic": "数据处理 · 模拟题",
      "difficulty": 3,
      "stem": "在“人货场”的业务模块下，有可能成为描述“场”的情况的相关数据表是",
      "options": [
        "订单表",
        "订单详情表",
        "客户详情表",
        "区域表"
      ],
      "answer": [
        0,
        1
      ],
      "explanation": "“人货场”中的“场”指的是与交易行为相关的业务模块，所以AB是正确选项。",
      "images": [],
      "source": "模拟题 2",
      "sourceNo": 86,
      "sub": 0
    },
    {
      "id": "M2-97",
      "type": "multiple",
      "topic": "数据处理 · 模拟题",
      "difficulty": 3,
      "stem": "维度字段间的层级关系又称为字段间的父子级关系，以下满足父子级关系的字段",
      "options": [
        "月份与星期",
        "省份与城市",
        "订单与订单详情",
        "品牌与产品"
      ],
      "answer": [
        1,
        2,
        3
      ],
      "explanation": "A月份对应多个星期的同时星期也属于多个不同月份，所以两者间不具备父子级关系，其他选项（BCD选项）是正确选项。",
      "images": [],
      "source": "模拟题 2",
      "sourceNo": 97,
      "sub": 0
    },
    {
      "id": "M2-98",
      "type": "multiple",
      "topic": "数据处理 · 模拟题",
      "difficulty": 3,
      "stem": "订单表与产品详情表可以通过产品ID构成多对一的连接关系，关于多对一连接关系下的透视计算描述正确的是",
      "options": [
        "以多表为主表",
        "以一表为主表",
        "以多表为维度表",
        "以一表为维度表"
      ],
      "answer": [
        0,
        3
      ],
      "explanation": "多对一连接关系下，进行透视计算时应以多表为主表，多表出度量为事实表，而一表为附表，一表出维度是维度表，所以正确答案是A与D。",
      "images": [],
      "source": "模拟题 2",
      "sourceNo": 98,
      "sub": 0
    },
    {
      "id": "M2-109-1",
      "type": "single",
      "topic": "数据处理 · 模拟题",
      "difficulty": 2,
      "stem": "下表是某电商平台各来源每天记录的各指标数据，根据下表回答以下问题： 上表每行记录的业务意义是",
      "options": [
        "访问来源的指标情况",
        "访问渠道的指标情况",
        "访问来源不同日期的指标情况",
        "访问渠道不同日期的指标情况"
      ],
      "answer": [
        2
      ],
      "explanation": "表中数据的主键是访问日期+访问来源，主键是业务数据的记录单位，所以正确答案是C。",
      "images": [
        "data/images/img_db23f9dd42.png",
        "data/images/img_9cc4275f39.png"
      ],
      "source": "模拟题 2",
      "sourceNo": 109,
      "sub": 1
    },
    {
      "id": "M3-1",
      "type": "single",
      "topic": "数据处理 · 模拟题",
      "difficulty": 2,
      "stem": "表格结构数据是业务工作中最为常见的数据类型，表格结构数据的基本处理单位是？",
      "options": [
        "字段",
        "单元格",
        "表",
        "列表"
      ],
      "answer": [
        1
      ],
      "explanation": "表格结构数据引用的基本单位是单元格。",
      "images": [],
      "source": "模拟题 3",
      "sourceNo": 1,
      "sub": 0
    },
    {
      "id": "M3-2",
      "type": "single",
      "topic": "数据处理 · 模拟题",
      "difficulty": 2,
      "stem": "结构化数据可以分为表格结构数据及表结构数据两类，以下哪个不是表结构数据的载体？",
      "options": [
        "Numbers",
        "Tableau",
        "Access",
        "PowerBI"
      ],
      "answer": [
        0
      ],
      "explanation": "Numbers是苹果公司的电子表格工具，其余三项都是表结构分析工具。",
      "images": [],
      "source": "模拟题 3",
      "sourceNo": 2,
      "sub": 0
    },
    {
      "id": "M3-5",
      "type": "single",
      "topic": "数据处理 · 模拟题",
      "difficulty": 2,
      "stem": "在电子表格工具中可以使用公式引用数据，下面哪个引用公式写法是错误的（）？",
      "options": [
        "B:B",
        "B2:D10",
        "1:20",
        "A1:19"
      ],
      "answer": [
        3
      ],
      "explanation": "从单元格地址到单元格地址，不能从单元格地址到行号。",
      "images": [],
      "source": "模拟题 3",
      "sourceNo": 5,
      "sub": 0
    },
    {
      "id": "M3-6",
      "type": "single",
      "topic": "数据处理 · 模拟题",
      "difficulty": 2,
      "stem": "电子表格工具中存在大量处理计算表格结构数据使用的函数，以下属于电子表格工具中文本函数的是？",
      "options": [
        "date",
        "vlookup",
        "right",
        "count"
      ],
      "answer": [
        2
      ],
      "explanation": "right是从右侧取连续字符串的函数，是文本函数。",
      "images": [],
      "source": "模拟题 3",
      "sourceNo": 6,
      "sub": 0
    },
    {
      "id": "M3-7",
      "type": "single",
      "topic": "数据处理 · 模拟题",
      "difficulty": 2,
      "stem": "表结构数据分析工具不自己产生数据而是通过获取其他数据源数据进行分析，表结构数据分析工具获取其他数据源的方式是？",
      "options": [
        "引用",
        "应用",
        "复制",
        "汇总"
      ],
      "answer": [
        0
      ],
      "explanation": "表结构数据分析工具通过ETL功能引用数据源数据。",
      "images": [],
      "source": "模拟题 3",
      "sourceNo": 7,
      "sub": 0
    },
    {
      "id": "M3-8",
      "type": "single",
      "topic": "数据处理 · 模拟题",
      "difficulty": 2,
      "stem": "在整合多表数据源进行横向合并操作时两表通过__进行连接。",
      "options": [
        "主键",
        "公共字段",
        "维度字段",
        "度量字段"
      ],
      "answer": [
        1
      ],
      "explanation": "主键、维度字段以及度量字段与两表横向合并操作无关，两表通过公共字段进行连接。",
      "images": [],
      "source": "模拟题 3",
      "sourceNo": 8,
      "sub": 0
    },
    {
      "id": "M3-11",
      "type": "single",
      "topic": "数据处理 · 模拟题",
      "difficulty": 2,
      "stem": "数据透视分析是业务描述性分析中的重要方法之一，关于透视分析中维度概念描述错误的是？",
      "options": [
        "业务观测角度",
        "多为文本型字段",
        "维度筛选度量",
        "维度字段只存在于维度表"
      ],
      "answer": [
        3
      ],
      "explanation": "维度字段既存在于维度表，也存在于事实表。",
      "images": [],
      "source": "模拟题 3",
      "sourceNo": 11,
      "sub": 0
    },
    {
      "id": "M3-12",
      "type": "single",
      "topic": "数据处理 · 模拟题",
      "difficulty": 2,
      "stem": "数据透视分析就是从不同维度观测不同度量，下列说法正确的是？",
      "options": [
        "维度被度量筛选",
        "维度、度量、汇总计算规则是数据透视三要素",
        "度量字段必须是数值型",
        "出度量的表称为维度表"
      ],
      "answer": [
        1
      ],
      "explanation": "维度筛选度量，度量被维度筛选；度量字段可以是文本型也可以是数值型；出度量的表为事实表。",
      "images": [],
      "source": "模拟题 3",
      "sourceNo": 12,
      "sub": 0
    },
    {
      "id": "M3-13",
      "type": "single",
      "topic": "数据处理 · 模拟题",
      "difficulty": 2,
      "stem": "五种常用的汇总计算规则分别是合计规则、平均规则、计数规则、最大值规则和最小值规则。以下说法正确的是？",
      "options": [
        "求和规则就是将对应维度项的所有度量值直接相加",
        "计数规则对表结构数据的任意一个字段计算都可以",
        "最大值规则和最小值规则一般用MAX和MIN函数表示",
        "平均规则可以直接使用AVERAGE函数"
      ],
      "answer": [
        2
      ],
      "explanation": "常规求和是将对应维度项下的所有度量值相加；计数规则一般选择主键字段进行计算；平均值陷阱问题，平均规则是合计规则/计数规则，AVERAGE函数计算的是主键字段的平均值。",
      "images": [],
      "source": "模拟题 3",
      "sourceNo": 13,
      "sub": 0
    },
    {
      "id": "M3-15",
      "type": "single",
      "topic": "数据处理 · 模拟题",
      "difficulty": 2,
      "stem": "业务分析维度主要围绕人、货、场，其中与“场”相关的业务行为表是？",
      "options": [
        "城市明细表",
        "进货明细表",
        "员工明细表",
        "产品明细表"
      ],
      "answer": [
        1
      ],
      "explanation": "“场”指交易场景，主要指事实表。",
      "images": [],
      "source": "模拟题 3",
      "sourceNo": 15,
      "sub": 0
    },
    {
      "id": "M3-16",
      "type": "single",
      "topic": "数据处理 · 模拟题",
      "difficulty": 2,
      "stem": "数据透视分析是业务描述性分析中的重要方法之一，关于度量概念的描述错误的是",
      "options": [
        "度量字段只能是数值型",
        "维度筛选度量",
        "度量字段通常存在于事实表中",
        "度量代表业务行为结果"
      ],
      "answer": [
        0
      ],
      "explanation": "度量字段可以为数值型，也可以是文本型。",
      "images": [],
      "source": "模拟题 3",
      "sourceNo": 16,
      "sub": 0
    },
    {
      "id": "M3-17",
      "type": "single",
      "topic": "数据处理 · 模拟题",
      "difficulty": 2,
      "stem": "理解表结构数据特征是使用表结构数据的前提，以下关于表结构数据特征描述正确的是？",
      "options": [
        "不同字段的记录行数可以不同",
        "字段中不能有null值",
        "一行记录只能有一种数据类型",
        "主键可以由多个字段构成"
      ],
      "answer": [
        3
      ],
      "explanation": "一张表的所有字段的记录行数必须相同；字段中可以出现null值；一行记录可以有不同数据类型；主键可以是一个字段也可以是由多个字段构成。",
      "images": [],
      "source": "模拟题 3",
      "sourceNo": 17,
      "sub": 0
    },
    {
      "id": "M3-18",
      "type": "single",
      "topic": "数据处理 · 模拟题",
      "difficulty": 2,
      "stem": "主键是表结构数据中重要概念之一，针对主键描述错误的是？",
      "options": [
        "一个表只能有一个主键",
        "主键中不能有null值",
        "主键只能是一个字段",
        "主键中不能有重复值"
      ],
      "answer": [
        2
      ],
      "explanation": "由多个字段构成的主键称为多字段联合主键。",
      "images": [],
      "source": "模拟题 3",
      "sourceNo": 18,
      "sub": 0
    },
    {
      "id": "M3-19",
      "type": "single",
      "topic": "数据处理 · 模拟题",
      "difficulty": 2,
      "stem": "在表结构数据中存在没有明确数值的记录，该处的记录中使用的是“空值”，以下对“空值”描述错误的是（）？",
      "options": [
        "空值在计算机中用“null”表示",
        "空值又称为缺失值",
        "任何一个字段都可以出现空值",
        "当缺失值出现在文本型字段中且对分析结果影响不大时可以选择不进行处理"
      ],
      "answer": [
        2
      ],
      "explanation": "主键字段非空不重复。",
      "images": [],
      "source": "模拟题 3",
      "sourceNo": 19,
      "sub": 0
    },
    {
      "id": "M3-40",
      "type": "single",
      "topic": "数据处理 · 模拟题",
      "difficulty": 2,
      "stem": "以下字段来自描述某电商平台客户交易行为细节的订单详情表，其中可作为度量进行常规求和计算的字段是？",
      "options": [
        "客户编号",
        "页面编号",
        "访问时间",
        "购买金额"
      ],
      "answer": [
        3
      ],
      "explanation": "购买金额是交易行为结果，是数值型字段可用来进行常规求和计算。",
      "images": [],
      "source": "模拟题 3",
      "sourceNo": 40,
      "sub": 0
    },
    {
      "id": "M3-46",
      "type": "single",
      "topic": "数据处理 · 模拟题",
      "difficulty": 2,
      "stem": "在维度汇总度量的过程中，不是只能应用某一个维度而是可以将多个不同的维度放在一起来进行嵌套使用，下列说法错误的是（）",
      "options": [
        "随着维度信息的增多，我们观测数据的情况就会更加的详细",
        "随着嵌套的维度越来越多，我们理解数据的难度也越来越大",
        "数据透视分析是从不同维度观测不同度量，因此维度和度量越多越好",
        "可以通过切片器来处理维度的筛选"
      ],
      "answer": [
        2
      ],
      "explanation": "不要在展示的结果上嵌套过多的维度信息和度量信息。",
      "images": [],
      "source": "模拟题 3",
      "sourceNo": 46,
      "sub": 0
    },
    {
      "id": "M3-47",
      "type": "single",
      "topic": "数据处理 · 模拟题",
      "difficulty": 2,
      "stem": "建立两表的连接关系，需要找到公共字段，满足公共字段的条件不正确的是建立两表的连接关系，需要找到公共字段，满足公共字段的条件不正确的是？",
      "options": [
        "数据类型不一定相同",
        "字段名不一定相同",
        "记录数量不一定相同",
        "记录可以有重复值"
      ],
      "answer": [
        0
      ],
      "explanation": "公共字段的字段名不一定相同，但记录值的数据类型必须相同，记录数量可以不相同，记录可以有重复值，只是多对多合并汇总会造成重复计算的结果。",
      "images": [],
      "source": "模拟题 3",
      "sourceNo": 47,
      "sub": 0
    },
    {
      "id": "M3-48",
      "type": "single",
      "topic": "数据处理 · 模拟题",
      "difficulty": 2,
      "stem": "订单详情表是以每一笔订单的每一件商品为最小业务记录单位进行记录的，那么可能成为订单详情表的主键字段的是（）？",
      "options": [
        "订单编号",
        "产品编号",
        "订单ID",
        "订单编号+产品编号"
      ],
      "answer": [
        3
      ],
      "explanation": "订单详情表的主键字段可以是订单编号+产品编号，即每笔订单的购买商品明细。",
      "images": [],
      "source": "模拟题 3",
      "sourceNo": 48,
      "sub": 0
    },
    {
      "id": "M3-81",
      "type": "multiple",
      "topic": "数据处理 · 模拟题",
      "difficulty": 3,
      "stem": "表格结构数据是数据分析中常用的数据结构之一，以下属于表格结构数据分析工具的是（）？",
      "options": [
        "Numbers",
        "Tableau",
        "Excel",
        "W PS"
      ],
      "answer": [
        0,
        2,
        3
      ],
      "explanation": "Tableau属于表结构数据分析工具。",
      "images": [],
      "source": "模拟题 3",
      "sourceNo": 81,
      "sub": 0
    },
    {
      "id": "M3-82",
      "type": "multiple",
      "topic": "数据处理 · 模拟题",
      "difficulty": 3,
      "stem": "主键是表结构数据中的重要内容，以下对于主键特征的描述正确的是？",
      "options": [
        "主键字段具有非空不重复的特征",
        "主键字段的物理意义是作为表的业务记录单位",
        "主键字段可以是由多个字段构成",
        "可以通过SQL语句确认表的主键字段"
      ],
      "answer": [
        0,
        2,
        3
      ],
      "explanation": "主键字段的业务意义是作为表的业务记录单位；物理意义是定位表中的某个具体数值。",
      "images": [],
      "source": "模拟题 3",
      "sourceNo": 82,
      "sub": 0
    },
    {
      "id": "M3-83",
      "type": "multiple",
      "topic": "数据处理 · 模拟题",
      "difficulty": 3,
      "stem": "商业智能系统主要用于为企业决策者快速提供完整、准确、深入的数据分析结果，帮助企业决策者实现商业洞察，做出正确决策判断，从而最终帮助企业创造更多商业价值。其中商业智能系统功能的组成部分包括？",
      "options": [
        "ETL",
        "数据库",
        "OLAP",
        "数据仓库"
      ],
      "answer": [
        0,
        2,
        3
      ],
      "explanation": "关系数据库管理系统虽然强于业务数据的存储与读取，但并不善于对海量数据进行计算分析。",
      "images": [],
      "source": "模拟题 3",
      "sourceNo": 83,
      "sub": 0
    },
    {
      "id": "M3-91",
      "type": "multiple",
      "topic": "数据处理 · 模拟题",
      "difficulty": 3,
      "stem": "多维透视分析可以帮助经销商来优化进销存各环节业务流程行为，以下说法正确的是（）？",
      "options": [
        "提高在单位时间内进销存的周转速度",
        "进销存三个环节属于事实表",
        "库存货品要保证充足，越多越好",
        "可视化报表可以帮助决策者全方位的了解进销存各个业务环节的好坏程度"
      ],
      "answer": [
        0,
        1,
        3
      ],
      "explanation": "库存较多造成货物挤压，进销存应处于平衡状态。",
      "images": [],
      "source": "模拟题 3",
      "sourceNo": 91,
      "sub": 0
    },
    {
      "id": "M3-93",
      "type": "multiple",
      "topic": "数据处理 · 模拟题",
      "difficulty": 3,
      "stem": "在维度汇总度量的过程中，不是只能应用某一个维度而是可以将多个不同的维度放在一起来进行嵌套使用，下列说法正确的是？",
      "options": [
        "随着维度信息的增多，我们观测数据的情况就会更加的详细",
        "随着嵌套的维度越来越多，我们理解数据的难度也越来越大",
        "在展示的结果上嵌套的维度信息越多越好",
        "可以通过切片器来处理维度的筛选"
      ],
      "answer": [
        0,
        1,
        3
      ],
      "explanation": "不要在展示的结果上嵌套过多的维度信息。",
      "images": [],
      "source": "模拟题 3",
      "sourceNo": 93,
      "sub": 0
    },
    {
      "id": "M3-103",
      "type": "multiple",
      "topic": "数据处理 · 模拟题",
      "difficulty": 3,
      "stem": "在“人货场”的业务模块下，有可能成为描述“场”的情况的相关数据表是（）？",
      "options": [
        "订单表",
        "订单详情表",
        "客户详情表",
        "区域表"
      ],
      "answer": [
        0,
        1
      ],
      "explanation": "人货场”中的“场”指的是与交易行为相关的业务模块，所以AB是正确选项。",
      "images": [],
      "source": "模拟题 3",
      "sourceNo": 103,
      "sub": 0
    },
    {
      "id": "M3-112-2",
      "type": "single",
      "topic": "数据处理 · 模拟题",
      "difficulty": 2,
      "stem": "图中是某公司从系统中导出的部分业务数据表，请根据表中数据回答以下问题： 订单表左连接区域表后，统计不同区域名称的订单数量，汇总结果的记录有几行？",
      "options": [
        "1",
        "2",
        "3",
        "4"
      ],
      "answer": [
        2
      ],
      "explanation": "区域名称分别是东北、华北和空值。",
      "images": [
        "data/images/img_4a424aa229.png",
        "data/images/img_546a04cd42.png",
        "data/images/img_ce8b72d37f.png"
      ],
      "source": "模拟题 3",
      "sourceNo": 112,
      "sub": 2
    },
    {
      "id": "M3-113-1",
      "type": "single",
      "topic": "数据处理 · 模拟题",
      "difficulty": 2,
      "stem": "图中是某学校记录的学生成绩信息，请根据图表内容回答以下问题： 请问计算机系的平均成绩是多少？",
      "options": [
        "81.7",
        "68.5",
        "89.9",
        "91.9"
      ],
      "answer": [
        2
      ],
      "explanation": "计算机系的总成绩是359.4，有四位同学的成绩，平均值为359.4/4=89.9。",
      "images": [
        "data/images/img_4a424aa229.png",
        "data/images/img_546a04cd42.png",
        "data/images/img_ce8b72d37f.png"
      ],
      "source": "模拟题 3",
      "sourceNo": 113,
      "sub": 1
    },
    {
      "id": "M3-114-1",
      "type": "single",
      "topic": "数据处理 · 模拟题",
      "difficulty": 2,
      "stem": "图中是某公司从系统中导出的部分业务数据表，请根据表中数据回答以下问题： 客户李明的购买金额是多少？",
      "options": [
        "500",
        "400",
        "450",
        "300"
      ],
      "answer": [
        0
      ],
      "explanation": "李明有两笔订单，金额分别是200和300，共计500。",
      "images": [
        "data/images/img_ce8b72d37f.png",
        "data/images/img_4a424aa229.png"
      ],
      "source": "模拟题 3",
      "sourceNo": 114,
      "sub": 1
    },
    {
      "id": "M3-118-1",
      "type": "single",
      "topic": "数据处理 · 模拟题",
      "difficulty": 2,
      "stem": "请根据消费明细表中数据回答以下问题： 订单数量是多少？",
      "options": [
        "2",
        "3",
        "4",
        "5"
      ],
      "answer": [
        3
      ],
      "explanation": "对订单编号非重复计数。",
      "images": [
        "data/images/img_bd499568e9.png",
        "data/images/img_105ec38ab1.png",
        "data/images/img_a5422959a6.png"
      ],
      "source": "模拟题 3",
      "sourceNo": 118,
      "sub": 1
    },
    {
      "id": "M3-118-2",
      "type": "single",
      "topic": "数据处理 · 模拟题",
      "difficulty": 2,
      "stem": "请根据消费明细表中数据回答以下问题： 产品A销售了几次？",
      "options": [
        "1",
        "2",
        "3",
        "4"
      ],
      "answer": [
        1
      ],
      "explanation": "产品A有两笔不同的订单，代表销售了两次。",
      "images": [
        "data/images/img_bd499568e9.png",
        "data/images/img_105ec38ab1.png",
        "data/images/img_a5422959a6.png"
      ],
      "source": "模拟题 3",
      "sourceNo": 118,
      "sub": 2
    },
    {
      "id": "M3-119-1-2",
      "type": "single",
      "topic": "数据处理 · 模拟题",
      "difficulty": 2,
      "stem": "图中是2020/01/01-2020/1/7日的销售记录和退货记录。 请问实际订单量是多少？",
      "options": [
        "3",
        "4",
        "5",
        "6"
      ],
      "answer": [
        3
      ],
      "explanation": "A003和A006全部退掉了，一共8笔订单，产生实际销售额的是8-2=6笔订单。",
      "images": [
        "data/images/img_105ec38ab1.png",
        "data/images/img_a5422959a6.png",
        "data/images/img_bd499568e9.png",
        "data/images/img_703085ee37.png"
      ],
      "source": "模拟题 3",
      "sourceNo": 119,
      "sub": 1
    },
    {
      "id": "M3-119-2-2",
      "type": "single",
      "topic": "数据处理 · 模拟题",
      "difficulty": 2,
      "stem": "图中是2020/01/01-2020/1/7日的销售记录和退货记录。 请问实际销售额是多少？",
      "options": [
        "120",
        "130",
        "150",
        "160"
      ],
      "answer": [
        3
      ],
      "explanation": "总销售额-总退货额=220-60=160。",
      "images": [
        "data/images/img_105ec38ab1.png",
        "data/images/img_a5422959a6.png",
        "data/images/img_bd499568e9.png",
        "data/images/img_703085ee37.png"
      ],
      "source": "模拟题 3",
      "sourceNo": 119,
      "sub": 2
    },
    {
      "id": "M3-123-4",
      "type": "single",
      "topic": "数据处理 · 模拟题",
      "difficulty": 2,
      "stem": "图中是某公司的销售数据表和商品表、品类表，请回答以下问题： 下列哪种分析结果无法汇总得出？",
      "options": [
        "不同品类的销售利润",
        "不同商品的销售金额",
        "不同年份的销售利润",
        "不同年份的订单数量"
      ],
      "answer": [
        3
      ],
      "explanation": "没有订单id字段，无法统计出订单数量。",
      "images": [
        "data/images/img_05c93b5607.png",
        "data/images/img_4b5df5e8be.png",
        "data/images/img_c66520049a.png",
        "data/images/img_c37530993f.png"
      ],
      "source": "模拟题 3",
      "sourceNo": 123,
      "sub": 4
    },
    {
      "id": "M3-127-3",
      "type": "single",
      "topic": "数据处理 · 模拟题",
      "difficulty": 2,
      "stem": "图中提供了零售表和VIP表，请回答以下问题： 想实现动态查看各年的主要用户类别，需要制作动态报表，下列哪个工具可以制作？",
      "options": [
        "Tableau",
        "Access",
        "SPSS",
        "Python"
      ],
      "answer": [
        0
      ],
      "explanation": "Tableau是BI报表工具。",
      "images": [
        "data/images/img_d7d0742d98.png",
        "data/images/img_76f61c388d.png"
      ],
      "source": "模拟题 3",
      "sourceNo": 127,
      "sub": 3
    }
  ]
};