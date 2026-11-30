window.CDA_PARTS = window.CDA_PARTS || {};
window.CDA_PARTS[12] = {
  "id": 12,
  "name": "数据模型",
  "weight": 8,
  "summary": "来自 3 套 CDA Level I 模拟题的数据模型题目。",
  "questions": [
    {
      "id": "M1-53",
      "type": "single",
      "topic": "数据模型 · 模拟题",
      "difficulty": 2,
      "stem": "多维数据模型是数据仓库中数据组织的一种模型，多维数据模型工具功能定位是（）",
      "options": [
        "OLAP",
        "OLTP",
        "DW",
        "ETL"
      ],
      "answer": [
        0
      ],
      "explanation": "OLAP是联机分析处理，是搭建多维数据模型的处理过程，所以答案是A。",
      "images": [],
      "source": "模拟题 1",
      "sourceNo": 53,
      "sub": 0
    },
    {
      "id": "M1-54",
      "type": "single",
      "topic": "数据模型 · 模拟题",
      "difficulty": 2,
      "stem": "关系型数据库在系统搭建以及数据分析过程中都发挥着重要作用，对于关系型数据库功能的核心定位应属于（）",
      "options": [
        "OLTP",
        "OLAP",
        "DW",
        "Cube"
      ],
      "answer": [
        0
      ],
      "explanation": "数据库主要功能是事务处理用的，所以定位是OLTP，联机事务处理，所以答案是A。",
      "images": [],
      "source": "模拟题 1",
      "sourceNo": 54,
      "sub": 0
    },
    {
      "id": "M1-55",
      "type": "single",
      "topic": "数据模型 · 模拟题",
      "difficulty": 2,
      "stem": "横向合并两表时不太可能遇到的连接关系是（）",
      "options": [
        "一对一",
        "一对多",
        "多对多",
        "多对一"
      ],
      "answer": [
        0
      ],
      "explanation": "一对一指的是两表具有相同主键，在数据库中基本不会出现这种情况，所以答案是A。",
      "images": [],
      "source": "模拟题 1",
      "sourceNo": 55,
      "sub": 0
    },
    {
      "id": "M1-57",
      "type": "single",
      "topic": "数据模型 · 模拟题",
      "difficulty": 2,
      "stem": "表结构数据分析过程中，ETL发挥着重要作用，以下关于ETL功能描述错误的是（）",
      "options": [
        "抽取",
        "转换",
        "加载",
        "分析"
      ],
      "answer": [
        3
      ],
      "explanation": "ETL包含抽取、转换以及加载功能，不包含分析功能，所以答案是D。",
      "images": [],
      "source": "模拟题 1",
      "sourceNo": 57,
      "sub": 0
    },
    {
      "id": "M1-103",
      "type": "single",
      "topic": "数据模型 · 模拟题",
      "difficulty": 2,
      "stem": "以下是某快消品经销商后台关于进销存业务的多表连接E-R图，请根据图中多表连接关系回答以下问题：上图多表连接关系中，可以作为事实表使用的表的个数是（）个",
      "options": [
        "3",
        "4",
        "5",
        "6"
      ],
      "answer": [
        0
      ],
      "explanation": "进、销、存三个业务模式对应销售表、采购进货单明细与库存表三个事实表，所以正确答案是A。",
      "images": [
        "data/images/img_979545d3bc.png",
        "data/images/img_2be349e9e8.png",
        "data/images/img_350aa6a2b3.png",
        "data/images/img_85b8914497.png"
      ],
      "source": "模拟题 1",
      "sourceNo": 103,
      "sub": 0
    },
    {
      "id": "M1-104-1",
      "type": "single",
      "topic": "数据模型 · 模拟题",
      "difficulty": 2,
      "stem": "以下是某快消品经销商后台关于进销存业务的多表连接E-R图，请根据图中多表连接关系回答以下问题： 销售表、库存表、采购进货单明细表、产品表构成的连接模式是（）",
      "options": [
        "星型模式",
        "星座模式",
        "雪花模式",
        "交叉模式"
      ],
      "answer": [
        1
      ],
      "explanation": "多个事实表共用某些维度表的连接模式成为星座模式，所以正确答案是B。",
      "images": [
        "data/images/img_2be349e9e8.png",
        "data/images/img_979545d3bc.png",
        "data/images/img_350aa6a2b3.png",
        "data/images/img_85b8914497.png"
      ],
      "source": "模拟题 1",
      "sourceNo": 104,
      "sub": 1
    },
    {
      "id": "M1-129-1",
      "type": "single",
      "topic": "数据模型 · 模拟题",
      "difficulty": 2,
      "stem": "下图是某公司交易相关的各表连接关系，观察下图回答以下问题： 订单表与订单提成表都是用来记录交易行为的数据表，从上图中判断订单表与订单提成表间的连接关系是（）",
      "options": [
        "雪花模式",
        "星型模式",
        "交叉连接",
        "星座模式"
      ],
      "answer": [
        2
      ],
      "explanation": "从订单表到订单提成表有多条筛选路径，所以是交叉连接，所以选C。",
      "images": [
        "data/images/img_6e5b637233.png",
        "data/images/img_b5dd801255.png"
      ],
      "source": "模拟题 1",
      "sourceNo": 129,
      "sub": 1
    },
    {
      "id": "M1-137-1",
      "type": "single",
      "topic": "数据模型 · 模拟题",
      "difficulty": 2,
      "stem": "下图是某企业各表间的E-R关系图，根据下图回答以下问题： 根据各表中字段内容及连接关系判断上图可能描述的企业是（）",
      "options": [
        "银行",
        "电商",
        "游戏",
        "物流"
      ],
      "answer": [
        1
      ],
      "explanation": "根据各表中字段内容及连接关系判断上图可能描述的企业是。",
      "images": [
        "data/images/img_1a010d7989.png",
        "data/images/img_b081fb7580.png"
      ],
      "source": "模拟题 1",
      "sourceNo": 137,
      "sub": 1
    },
    {
      "id": "M1-138-1",
      "type": "single",
      "topic": "数据模型 · 模拟题",
      "difficulty": 2,
      "stem": "下图是某企业各表间的E-R关系图，根据下图回答以下问题： 根据上图连接关系判断，上图Orderinfo可以筛选的表是（）",
      "options": [
        "Userinfo",
        "Goodsinfo",
        "Orderdetail",
        "Regioninfo"
      ],
      "answer": [
        2
      ],
      "explanation": "Orderinfo与Orderdetail是一对多的关系，所以选C。",
      "images": [
        "data/images/img_b081fb7580.png",
        "data/images/img_1a010d7989.png"
      ],
      "source": "模拟题 1",
      "sourceNo": 138,
      "sub": 1
    },
    {
      "id": "M1-138-1-2",
      "type": "single",
      "topic": "数据模型 · 模拟题",
      "difficulty": 2,
      "stem": "下图是某企业各表间的E-R关系图，根据下图回答以下问题： 根据上图各表字段内容及连接关系判断，上图反映的业务模块是（）",
      "options": [
        "进销存",
        "人货场",
        "流量、转化、客单价",
        "以上都不是"
      ],
      "answer": [
        1
      ],
      "explanation": "上图描述的是服装电商中人货场的业务场景，所以选B。",
      "images": [
        "data/images/img_b081fb7580.png",
        "data/images/img_1a010d7989.png"
      ],
      "source": "模拟题 1",
      "sourceNo": 138,
      "sub": 1
    },
    {
      "id": "M1-139-1",
      "type": "single",
      "topic": "数据模型 · 模拟题",
      "difficulty": 2,
      "stem": "下图是某企业各表间的E-R关系图，根据下图回答以下问题： Goodsbrand表中记录了产品的品牌信息，根据上图各表内容及连接关系判断，上图中Goodsbrand不能筛选的表是（）",
      "options": [
        "Goodsinfo",
        "Orderdetail",
        "Orderinfo",
        "以上全是"
      ],
      "answer": [
        2
      ],
      "explanation": "Orderinfo用来连接客户一侧内容，没有展开到产品层级，所以不能与Goodsbrand产生筛选逻辑，所以选C。",
      "images": [
        "data/images/img_b081fb7580.png"
      ],
      "source": "模拟题 1",
      "sourceNo": 139,
      "sub": 1
    },
    {
      "id": "M2-2",
      "type": "single",
      "topic": "数据模型 · 模拟题",
      "difficulty": 2,
      "stem": "BI报表基于表结构数据进行制作，在BI报表中使用的表结构数据主要来自（）？",
      "options": [
        "ETL",
        "OLTP",
        "DB",
        "DW"
      ],
      "answer": [
        3
      ],
      "explanation": "BI报表使用DW汇总不同数据源数据作为自己的数据源使用。",
      "images": [],
      "source": "模拟题 2",
      "sourceNo": 2,
      "sub": 0
    },
    {
      "id": "M2-34",
      "type": "single",
      "topic": "数据模型 · 模拟题",
      "difficulty": 2,
      "stem": "某电商平台为分析人货场业务模块情况搭建了多维数据模型，在模型中，以订单号+产品号为主键的订单详情表应连接人、货、场中哪个业务模块下的数据表？",
      "options": [
        "人",
        "货",
        "场",
        "以上都不对"
      ],
      "answer": [
        1
      ],
      "explanation": "订单详情表精确到产品，所以可用来连接货。",
      "images": [
        "data/images/img_f959916ef9.png"
      ],
      "source": "模拟题 2",
      "sourceNo": 34,
      "sub": 0
    },
    {
      "id": "M2-58",
      "type": "single",
      "topic": "数据模型 · 模拟题",
      "difficulty": 2,
      "stem": "为某电商销售情况分析，使用订单表、产品表与客户表搭建了多维数据模型，在这三表间进行多维透视分析时，以下选项中描述正确的是（）？",
      "options": [
        "三表生成星型模式连接",
        "三表生成星座模式连接",
        "三表生成雪花模式连接",
        "三表生成交叉模式连接"
      ],
      "answer": [
        0
      ],
      "explanation": "订单表、产品表与客户表搭建的多维数据模型，属于一个事实表连接两个维度表是星型模式，所以选A。",
      "images": [],
      "source": "模拟题 2",
      "sourceNo": 58,
      "sub": 0
    },
    {
      "id": "M2-66",
      "type": "single",
      "topic": "数据模型 · 模拟题",
      "difficulty": 2,
      "stem": "在某电商企业数据库中使用订单表、产品表与品牌表构成多维模型，三者可能构成的连接模式是（）？",
      "options": [
        "雪花模型",
        "交叉模型",
        "星型模型",
        "星座模型"
      ],
      "answer": [
        0
      ],
      "explanation": "订单表是事实表展开产品与品牌两层维度表，展开多层维度是雪花模式，所以正确答案是A。",
      "images": [],
      "source": "模拟题 2",
      "sourceNo": 66,
      "sub": 0
    },
    {
      "id": "M2-67",
      "type": "single",
      "topic": "数据模型 · 模拟题",
      "difficulty": 2,
      "stem": "针对多维数据模型中星座模式表述正确的是（）？",
      "options": [
        "一个维度表连接多个事实表",
        "多个维度表连接多个事实表",
        "一个事实表连接多个维度表",
        "多个事实表共用某些维度表"
      ],
      "answer": [
        3
      ],
      "explanation": "星座模式是多个事实表共用某些维度表的连接模式，所以正确答案是D。",
      "images": [],
      "source": "模拟题 2",
      "sourceNo": 67,
      "sub": 0
    },
    {
      "id": "M2-68",
      "type": "single",
      "topic": "数据模型 · 模拟题",
      "difficulty": 2,
      "stem": "在某零售企业销售业务的多维模型中可能成为事实表的是（）？",
      "options": [
        "客户信息表",
        "产品信息表",
        "销售表",
        "品牌信息表"
      ],
      "answer": [
        2
      ],
      "explanation": "事实表记录业务行为过程，所以选C，其余选项是维度表。",
      "images": [],
      "source": "模拟题 2",
      "sourceNo": 68,
      "sub": 0
    },
    {
      "id": "M2-69",
      "type": "single",
      "topic": "数据模型 · 模拟题",
      "difficulty": 2,
      "stem": "在多个数据表连接构成的多维模型下，星型模式是（）？",
      "options": [
        "一个维度表连接多个事实表",
        "多个维度表连接多个事实表",
        "一个事实表连接多个维度表",
        "多个事实表连接多个维度表"
      ],
      "answer": [
        2
      ],
      "explanation": "星型模式是多个维度表共用一个事实表的连接模式，所以正确答案选C。",
      "images": [
        "data/images/img_d46baa41e3.png"
      ],
      "source": "模拟题 2",
      "sourceNo": 69,
      "sub": 0
    },
    {
      "id": "M2-70",
      "type": "single",
      "topic": "数据模型 · 模拟题",
      "difficulty": 2,
      "stem": "某零售企业数据库中产品表与品牌表的对应关系是（）？",
      "options": [
        "多对一",
        "一对一",
        "多对多",
        "一对多"
      ],
      "answer": [
        0
      ],
      "explanation": "一个品牌下有多种产品，所以选A。",
      "images": [],
      "source": "模拟题 2",
      "sourceNo": 70,
      "sub": 0
    },
    {
      "id": "M2-72",
      "type": "single",
      "topic": "数据模型 · 模拟题",
      "difficulty": 2,
      "stem": "在电商业务中的客户表与订单表的对应关系是（）？",
      "options": [
        "一对多",
        "一对一",
        "多对多",
        "多对一"
      ],
      "answer": [
        0
      ],
      "explanation": "客户表是维度表是一表，订单表是事实表是多表，所以选A。",
      "images": [],
      "source": "模拟题 2",
      "sourceNo": 72,
      "sub": 0
    },
    {
      "id": "M2-99",
      "type": "multiple",
      "topic": "数据模型 · 模拟题",
      "difficulty": 3,
      "stem": "结合表名代表的业务意义判断以下可以连接在一起的表是",
      "options": [
        "订单表与订单详情表",
        "库存表与进货表",
        "销售表与客户表",
        "产品表与产品尺码表"
      ],
      "answer": [
        0,
        2,
        3
      ],
      "explanation": "B是进货业务与存货业务两个不同业务模块下的事实表相连，不同业务的事实表间需要通过共用的维度表才能连接，所以是错的，ACD都是正确选项。",
      "images": [],
      "source": "模拟题 2",
      "sourceNo": 99,
      "sub": 0
    },
    {
      "id": "M2-100",
      "type": "multiple",
      "topic": "数据模型 · 模拟题",
      "difficulty": 3,
      "stem": "事实表是用来记录业务行为结果的表，以下属于事实表的是",
      "options": [
        "订单表",
        "订单详情表",
        "客户表",
        "产品表"
      ],
      "answer": [
        0,
        1
      ],
      "explanation": "A、B选项是关于消费行为及消费行为细节的记录数据表，属于事实表，C、D是观测消费行为的维度信息，书友维度表，所以正确答案是A、B两项。",
      "images": [],
      "source": "模拟题 2",
      "sourceNo": 100,
      "sub": 0
    },
    {
      "id": "M2-106-1",
      "type": "single",
      "topic": "数据模型 · 模拟题",
      "difficulty": 2,
      "stem": "下图是某公司销售业务中使用的多表连接E-R图，请参照下图回答以下问题： 以上E-R图所示连接关系属于____模式",
      "options": [
        "星型连接",
        "交叉连接",
        "星座连接",
        "雪花连接"
      ],
      "answer": [
        0
      ],
      "explanation": "销售业绩表为事实表，其余表是维度表，一个事实表与多个维度表连接的连接模式是星型连接模式，所以正确答案是A。",
      "images": [
        "data/images/img_33defbd4ac.png",
        "data/images/img_9cc4275f39.png"
      ],
      "source": "模拟题 2",
      "sourceNo": 106,
      "sub": 1
    },
    {
      "id": "M2-106-2",
      "type": "single",
      "topic": "数据模型 · 模拟题",
      "difficulty": 2,
      "stem": "下图是某公司销售业务中使用的多表连接E-R图，请参照下图回答以下问题： 接上题，请选择关于各表连接对应关系，描述正确的答案是",
      "options": [
        "销售业绩表是多表",
        "客户信息表是多表",
        "城市信息表是多表",
        "产品信息表是多表"
      ],
      "answer": [
        0
      ],
      "explanation": "事实表是多表在汇总过程中贡献度量字段，其余维度表是一表，所以正确答案是A。",
      "images": [
        "data/images/img_33defbd4ac.png",
        "data/images/img_9cc4275f39.png"
      ],
      "source": "模拟题 2",
      "sourceNo": 106,
      "sub": 2
    },
    {
      "id": "M2-107-1",
      "type": "single",
      "topic": "数据模型 · 模拟题",
      "difficulty": 2,
      "stem": "下图是销售管理中使用的维度表与事实表的E-R图，请看图回答以下问题： 仔细观察上图中各表连接的对应关系并找出连接错误的一处编号是",
      "options": [
        "1",
        "2",
        "3",
        "没有错误"
      ],
      "answer": [
        2
      ],
      "explanation": "客户表与商机记录表是维度表与事实表的关系，应使用一对多的连接关系，所以错误处是C的编号3。",
      "images": [
        "data/images/img_9cc4275f39.png",
        "data/images/img_33defbd4ac.png",
        "data/images/img_db23f9dd42.png"
      ],
      "source": "模拟题 2",
      "sourceNo": 107,
      "sub": 1
    },
    {
      "id": "M2-112-1",
      "type": "single",
      "topic": "数据模型 · 模拟题",
      "difficulty": 2,
      "stem": "下图描述了某公司销售业务相关各表的连接关系，请观察下图回答以下问题： 产品表与区域表之间的筛选关系描述正确的是",
      "options": [
        "产品可以筛选区域",
        "区域可以筛选产品",
        "两者之间不存在筛选关系",
        "无法确认筛选关系"
      ],
      "answer": [
        2
      ],
      "explanation": "因为商机记录不能筛选产品或者区域，所以区域与产品间不能筛选。",
      "images": [
        "data/images/img_cbe8065f56.png",
        "data/images/img_06841a79a9.png"
      ],
      "source": "模拟题 2",
      "sourceNo": 112,
      "sub": 1
    },
    {
      "id": "M2-112-2",
      "type": "single",
      "topic": "数据模型 · 模拟题",
      "difficulty": 2,
      "stem": "下图描述了某公司销售业务相关各表的连接关系，请观察下图回答以下问题： 观察上图对应关系，结合维度表与事实表的业务关系判断上图连接关系有误的是",
      "options": [
        "产品与商机记录间的连接",
        "区域与商机记录间的连接",
        "客户与商机记录间的连接",
        "所有连接关系正确"
      ],
      "answer": [
        2
      ],
      "explanation": "C是一对一的连接关系，客户是维度表而商机记录是事实表，所以应该是一对多的关系，所以选C。",
      "images": [
        "data/images/img_cbe8065f56.png",
        "data/images/img_06841a79a9.png",
        "data/images/img_710e43b1f0.png",
        "data/images/img_e7150bf5bc.png"
      ],
      "source": "模拟题 2",
      "sourceNo": 112,
      "sub": 2
    },
    {
      "id": "M2-112-3",
      "type": "single",
      "topic": "数据模型 · 模拟题",
      "difficulty": 2,
      "stem": "下图描述了某公司销售业务相关各表的连接关系，请观察下图回答以下问题： 观察各表字段内容判断上图中属于事实表的是",
      "options": [
        "产品表",
        "客户表",
        "区域表",
        "商机记录表"
      ],
      "answer": [
        3
      ],
      "explanation": "商机记录表记录商机的执行行为，属于事实表，而其他都是维度表，所以选D。",
      "images": [
        "data/images/img_06841a79a9.png",
        "data/images/img_cbe8065f56.png",
        "data/images/img_710e43b1f0.png",
        "data/images/img_e7150bf5bc.png"
      ],
      "source": "模拟题 2",
      "sourceNo": 112,
      "sub": 3
    },
    {
      "id": "M2-112-4",
      "type": "single",
      "topic": "数据模型 · 模拟题",
      "difficulty": 2,
      "stem": "下图描述了某公司销售业务相关各表的连接关系，请观察下图回答以下问题： 根据上图各表的连接状态判断上图属于___连接模式",
      "options": [
        "星型模式",
        "雪花模式",
        "星座模式",
        "交叉连接"
      ],
      "answer": [
        0
      ],
      "explanation": "一个事实表连接多个维度表是星型模式，所以选A。",
      "images": [
        "data/images/img_06841a79a9.png",
        "data/images/img_cbe8065f56.png",
        "data/images/img_710e43b1f0.png",
        "data/images/img_e7150bf5bc.png"
      ],
      "source": "模拟题 2",
      "sourceNo": 112,
      "sub": 4
    },
    {
      "id": "M3-9",
      "type": "single",
      "topic": "数据模型 · 模拟题",
      "difficulty": 2,
      "stem": "横向合并两表时哪种对应关系几乎不存在？",
      "options": [
        "一对一",
        "一对多",
        "多对多",
        "多对一"
      ],
      "answer": [
        0
      ],
      "explanation": "一对一指的是两表具有相同主键，在数据库中基本不会出现这种情况。",
      "images": [],
      "source": "模拟题 3",
      "sourceNo": 9,
      "sub": 0
    },
    {
      "id": "M3-10",
      "type": "single",
      "topic": "数据模型 · 模拟题",
      "difficulty": 2,
      "stem": "多维数据模型是数据仓库中数据组织的一种模型，多维数据模型工具功能定位是（）？",
      "options": [
        "OLTP",
        "OLAP",
        "DW",
        "Cube"
      ],
      "answer": [
        1
      ],
      "explanation": "OLAP是联机分析处理，是搭建多维数据模型的处理过程。",
      "images": [],
      "source": "模拟题 3",
      "sourceNo": 10,
      "sub": 0
    },
    {
      "id": "M3-14",
      "type": "single",
      "topic": "数据模型 · 模拟题",
      "difficulty": 2,
      "stem": "ER关系图分星型模式、星座模式和雪花模式。以下哪个选项中的表可以构成星型模式？",
      "options": [
        "订单明细表、产品表、品牌表",
        "订单明细表、产品表、员工表",
        "订单表、进货表、库存表、产品表",
        "订单明细表、产品表、产品类别表"
      ],
      "answer": [
        1
      ],
      "explanation": "星型模式是一个事实表和多个维度表相连。",
      "images": [],
      "source": "模拟题 3",
      "sourceNo": 14,
      "sub": 0
    },
    {
      "id": "M3-41",
      "type": "single",
      "topic": "数据模型 · 模拟题",
      "difficulty": 2,
      "stem": "在零售业务中的客户表与销售人员表的对应关系是（）？",
      "options": [
        "一对多",
        "一对一",
        "多对多",
        "不存在直接关系"
      ],
      "answer": [
        3
      ],
      "explanation": "客户表是维度表是一表，销售人员表也是维度表是一表。",
      "images": [],
      "source": "模拟题 3",
      "sourceNo": 41,
      "sub": 0
    },
    {
      "id": "M3-42",
      "type": "single",
      "topic": "数据模型 · 模拟题",
      "difficulty": 2,
      "stem": "某零售企业数据库中产品表与产品子类别表的对应关系是（）？",
      "options": [
        "多对一",
        "一对一",
        "多对多",
        "一对多"
      ],
      "answer": [
        0
      ],
      "explanation": "一个子类别下有多种产品，所以选A。",
      "images": [],
      "source": "模拟题 3",
      "sourceNo": 42,
      "sub": 0
    },
    {
      "id": "M3-43",
      "type": "single",
      "topic": "数据模型 · 模拟题",
      "difficulty": 2,
      "stem": "在多个数据表连接构成的多维模型下，雪花模式是（）？",
      "options": [
        "一个维度表连接多个事实表",
        "多个维度表连接多个事实表",
        "一个事实表连接多个维度表",
        "一个事实表与一个维度表相连，维度表再与其他维度表相连"
      ],
      "answer": [
        3
      ],
      "explanation": "一个事实表与一个维度表相连，维度表再与其他维度表相连的模式属于雪花模式。",
      "images": [],
      "source": "模拟题 3",
      "sourceNo": 43,
      "sub": 0
    },
    {
      "id": "M3-84",
      "type": "multiple",
      "topic": "数据模型 · 模拟题",
      "difficulty": 3,
      "stem": "ETL是将所有分析所需的分散在企业内外部的零乱、标准不统一、没有质量保证的数据整合到一起，关于ETL的功能描述正确的是？",
      "options": [
        "抽取",
        "清洗转换",
        "加载",
        "分析"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explanation": "ETL是英文Extract-Transform-Load的首字母缩写，是将分析所使用的数据从数据源端经过抽取（Extract）、清洗转换（Transform）之后加载（Load）到数据仓库的过程。",
      "images": [],
      "source": "模拟题 3",
      "sourceNo": 84,
      "sub": 0
    },
    {
      "id": "M3-90",
      "type": "multiple",
      "topic": "数据模型 · 模拟题",
      "difficulty": 3,
      "stem": "事实表的主要特点是含有大量的数据，并且这些数据是可以汇总，并被记录的。以下可能成为事实表的是？",
      "options": [
        "客户信息表",
        "产品进货表",
        "销售订单表",
        "产品信息表"
      ],
      "answer": [
        1,
        2
      ],
      "explanation": "AD是维度表，BC是事实表。",
      "images": [],
      "source": "模拟题 3",
      "sourceNo": 90,
      "sub": 0
    },
    {
      "id": "M3-111-1",
      "type": "single",
      "topic": "数据模型 · 模拟题",
      "difficulty": 2,
      "stem": "图中是某公司记录销售情况相关的表建立好的多维分析模型，请根据模型回答以下问题： 该模型属于哪种连接模式？",
      "options": [
        "星型模式+雪花模式",
        "星座模式+雪花模式",
        "星座模式+星型模式+雪花模式",
        "以上都不对"
      ],
      "answer": [
        0
      ],
      "explanation": "一个事实表与多个维度表相连是星型模式，一个事实表与维度表相连，维度表再与维度表相连是雪花模式。",
      "images": [
        "data/images/img_546a04cd42.png",
        "data/images/img_ce8b72d37f.png",
        "data/images/img_4a424aa229.png"
      ],
      "source": "模拟题 3",
      "sourceNo": 111,
      "sub": 1
    },
    {
      "id": "M3-111-2",
      "type": "single",
      "topic": "数据模型 · 模拟题",
      "difficulty": 2,
      "stem": "图中是某公司记录销售情况相关的表建立好的多维分析模型，请根据模型回答以下问题： 产品表左连接品牌表的对应关系属于？",
      "options": [
        "一对多",
        "一对一",
        "多对一",
        "多对多"
      ],
      "answer": [
        2
      ],
      "explanation": "产品表与品牌表的公共字段是品牌id，产品表的品牌id是多，品牌表的品牌id是一。",
      "images": [
        "data/images/img_546a04cd42.png",
        "data/images/img_ce8b72d37f.png",
        "data/images/img_4a424aa229.png"
      ],
      "source": "模拟题 3",
      "sourceNo": 111,
      "sub": 2
    },
    {
      "id": "M3-112-1",
      "type": "single",
      "topic": "数据模型 · 模拟题",
      "difficulty": 2,
      "stem": "图中是某公司从系统中导出的部分业务数据表，请根据表中数据回答以下问题： 图中维度表的个数是？",
      "options": [
        "2",
        "3",
        "4",
        "5"
      ],
      "answer": [
        3
      ],
      "explanation": "除了订单表，其余均为维度表。",
      "images": [
        "data/images/img_546a04cd42.png",
        "data/images/img_ce8b72d37f.png",
        "data/images/img_4a424aa229.png"
      ],
      "source": "模拟题 3",
      "sourceNo": 112,
      "sub": 1
    },
    {
      "id": "M3-113-2",
      "type": "single",
      "topic": "数据模型 · 模拟题",
      "difficulty": 2,
      "stem": "图中是某学校记录的学生成绩信息，请根据图表内容回答以下问题： 请问这三张表可以构成哪种模式的模型？",
      "options": [
        "星座模式",
        "星型模式",
        "雪花模式",
        "无法建立"
      ],
      "answer": [
        1
      ],
      "explanation": "一个事实表与多个维度表相连是星型模式。",
      "images": [
        "data/images/img_4a424aa229.png",
        "data/images/img_546a04cd42.png",
        "data/images/img_ce8b72d37f.png"
      ],
      "source": "模拟题 3",
      "sourceNo": 113,
      "sub": 2
    },
    {
      "id": "M3-114-2",
      "type": "single",
      "topic": "数据模型 · 模拟题",
      "difficulty": 2,
      "stem": "图中是某公司从系统中导出的部分业务数据表，请根据表中数据回答以下问题： 订单表与品牌表需要通过哪张表建立间接的连接关系？",
      "options": [
        "产品表",
        "区域表",
        "销售人员表",
        "客户表"
      ],
      "answer": [
        0
      ],
      "explanation": "订单表与产品表连接，产品表再与品牌表连接。",
      "images": [
        "data/images/img_ce8b72d37f.png",
        "data/images/img_4a424aa229.png"
      ],
      "source": "模拟题 3",
      "sourceNo": 114,
      "sub": 2
    },
    {
      "id": "M3-123-1",
      "type": "single",
      "topic": "数据模型 · 模拟题",
      "difficulty": 2,
      "stem": "图中是某公司的销售数据表和商品表、品类表，请回答以下问题： 这三张表若建立多维分析模型，属于哪一种模式？",
      "options": [
        "星座模式",
        "雪花模型",
        "星型模式",
        "无法建立连接"
      ],
      "answer": [
        1
      ],
      "explanation": "一个事实表与维度表相连，维度表再与维度表相连，是雪花模式。",
      "images": [
        "data/images/img_4b5df5e8be.png",
        "data/images/img_c66520049a.png",
        "data/images/img_703085ee37.png",
        "data/images/img_05c93b5607.png"
      ],
      "source": "模拟题 3",
      "sourceNo": 123,
      "sub": 1
    },
    {
      "id": "M3-123-2",
      "type": "single",
      "topic": "数据模型 · 模拟题",
      "difficulty": 2,
      "stem": "图中是某公司的销售数据表和商品表、品类表，请回答以下问题： 销售表左连接商品表，对应关系属于？",
      "options": [
        "一对一",
        "一对多",
        "多对多",
        "多对一"
      ],
      "answer": [
        3
      ],
      "explanation": "销售表与商品表的公共字段是商品id，销售表是多，商品表是一。",
      "images": [
        "data/images/img_4b5df5e8be.png",
        "data/images/img_c66520049a.png",
        "data/images/img_05c93b5607.png",
        "data/images/img_703085ee37.png",
        "data/images/img_c37530993f.png"
      ],
      "source": "模拟题 3",
      "sourceNo": 123,
      "sub": 2
    },
    {
      "id": "M3-123-3",
      "type": "single",
      "topic": "数据模型 · 模拟题",
      "difficulty": 2,
      "stem": "图中是某公司的销售数据表和商品表、品类表，请回答以下问题： 商品表左连接品类表，对应关系属于？",
      "options": [
        "一对一",
        "一对多",
        "多对多",
        "多对一"
      ],
      "answer": [
        3
      ],
      "explanation": "商品表与品类表的公共字段是品类id，商品表是多，品类表是一。",
      "images": [
        "data/images/img_05c93b5607.png",
        "data/images/img_4b5df5e8be.png",
        "data/images/img_c66520049a.png",
        "data/images/img_c37530993f.png"
      ],
      "source": "模拟题 3",
      "sourceNo": 123,
      "sub": 3
    },
    {
      "id": "M3-124-1",
      "type": "single",
      "topic": "数据模型 · 模拟题",
      "difficulty": 2,
      "stem": "请根据图中数据回答以下问题： 若将这四张表建立多维分析模型，属于哪一种模式？",
      "options": [
        "星座模式",
        "星型模式",
        "星座模式+星型模式",
        "无法建立连接"
      ],
      "answer": [
        2
      ],
      "explanation": "一个事实表与多个维度表相连是星型模式；多个事实表共用某个维度表是星座模式。",
      "images": [
        "data/images/img_05c93b5607.png",
        "data/images/img_4b5df5e8be.png",
        "data/images/img_c66520049a.png",
        "data/images/img_c37530993f.png"
      ],
      "source": "模拟题 3",
      "sourceNo": 124,
      "sub": 1
    },
    {
      "id": "M3-124-2",
      "type": "single",
      "topic": "数据模型 · 模拟题",
      "difficulty": 2,
      "stem": "请根据图中数据回答以下问题： 若零售表与店铺日目标表相连，下列说法错误的是？",
      "options": [
        "可以建立连接关系，对应关系是多对多",
        "可用公共字段不止一个",
        "两表建立连接关系后，汇总计算结果没有实际参考意义",
        "可以建立连接关系并汇总求值使用"
      ],
      "answer": [
        3
      ],
      "explanation": "多对多的连接关系，汇总求值时会出现重复计算的问题。",
      "images": [
        "data/images/img_05c93b5607.png",
        "data/images/img_c37530993f.png",
        "data/images/img_4b5df5e8be.png",
        "data/images/img_c66520049a.png",
        "data/images/img_1ef9f5fd8b.png"
      ],
      "source": "模拟题 3",
      "sourceNo": 124,
      "sub": 2
    },
    {
      "id": "M3-124-4",
      "type": "single",
      "topic": "数据模型 · 模拟题",
      "difficulty": 2,
      "stem": "请根据图中数据回答以下问题： 店铺表左连接店铺日目标表，对应关系是？",
      "options": [
        "一对一",
        "一对多",
        "多对多",
        "多对一"
      ],
      "answer": [
        1
      ],
      "explanation": "店铺表和店铺日目标表的公共字段是店铺id，店铺表是一，店铺日目标表是多。",
      "images": [
        "data/images/img_c37530993f.png",
        "data/images/img_05c93b5607.png",
        "data/images/img_1ef9f5fd8b.png"
      ],
      "source": "模拟题 3",
      "sourceNo": 124,
      "sub": 4
    }
  ]
};