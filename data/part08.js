window.CDA_PARTS = window.CDA_PARTS || {};
window.CDA_PARTS[8] = {
  "id": 8,
  "name": "SQL 数据库应用",
  "weight": 12,
  "summary": "来自 3 套 CDA Level I 模拟题的SQL 数据库应用题目。",
  "questions": [
    {
      "id": "M1-26",
      "type": "single",
      "topic": "SQL · 模拟题",
      "difficulty": 2,
      "stem": "以下哪个SQL函数可以完成对数字的四舍五入？",
      "options": [
        "FLOOR",
        "CEILING",
        "ROUND",
        "TRUNCATE"
      ],
      "answer": [
        2
      ],
      "explanation": "floor(x)表示返回小于x的最大整数值（去掉小数取整），ceiling(x)表示返回大于x的最小整数值（进一取整），round(x,y)表示返回参数x的四舍五入的有y位小数的值（四舍五入），truncate(x,y)表示返回数字x截短为y位小数的结果。",
      "images": [],
      "source": "模拟题 1",
      "sourceNo": 26,
      "sub": 0
    },
    {
      "id": "M1-27",
      "type": "single",
      "topic": "SQL · 模拟题",
      "difficulty": 2,
      "stem": "以下聚合函数中，使⽤正确的是（）",
      "options": [
        "COUNT(*)",
        "MIN(*)",
        "MAX(*)",
        "SUM (*)"
      ],
      "answer": [
        0
      ],
      "explanation": "COUNT()函数对一个或多个字段的值进⾏计数，COUNT(*)表示对表中所有字段的取值进⾏计数；⽽其他聚合函数只能对一个字段的值进⾏聚合计算。",
      "images": [],
      "source": "模拟题 1",
      "sourceNo": 27,
      "sub": 0
    },
    {
      "id": "M1-28",
      "type": "single",
      "topic": "SQL · 模拟题",
      "difficulty": 2,
      "stem": "求两个判断条件的交集结果时使用的运算符是？",
      "options": [
        "加号（+）",
        "等号（=）",
        "且（AND）",
        "或（OR）"
      ],
      "answer": [
        2
      ],
      "explanation": "加号（+）用于数学运算；等号（=）用于比较运算；且（AND）表示多个条件同时满足，即多个条件的交集；或（OR）表示多个条件满足其中的一个，即多个条件的并集。",
      "images": [],
      "source": "模拟题 1",
      "sourceNo": 28,
      "sub": 0
    },
    {
      "id": "M1-29",
      "type": "single",
      "topic": "SQL · 模拟题",
      "difficulty": 2,
      "stem": "子查询如果在SQL语句中放错位置是会报错的，子查询可以出现在以下哪个子句中？",
      "options": [
        "GROUPBY",
        "ORDERBY",
        "HAVING",
        "LIMIT"
      ],
      "answer": [
        2
      ],
      "explanation": "子查询可以出现在SELECT、W HERE、HAVING、FROM、JOIN子句中。",
      "images": [],
      "source": "模拟题 1",
      "sourceNo": 29,
      "sub": 0
    },
    {
      "id": "M1-30",
      "type": "single",
      "topic": "SQL · 模拟题",
      "difficulty": 2,
      "stem": "子查询使用的运算符ALL,表示的意思是（）",
      "options": [
        "满足所有条件",
        "满足任意一个条件",
        "一个都不满足",
        "满足一个条件"
      ],
      "answer": [
        0
      ],
      "explanation": "ALL表示每一个，全部条件都满足。",
      "images": [],
      "source": "模拟题 1",
      "sourceNo": 30,
      "sub": 0
    },
    {
      "id": "M1-31",
      "type": "single",
      "topic": "SQL · 模拟题",
      "difficulty": 2,
      "stem": "关于子查询的语法规则，正确的是（）",
      "options": [
        "子查询必须放在圆括号里",
        "由外到内执行，先执行外部的主查询，再执行内部的子查询",
        "可以嵌套无数个子查询",
        "所有的子查询都必须添加别名"
      ],
      "answer": [
        0
      ],
      "explanation": "子查询必须放在圆括号里，最多可以嵌套32个子查询，数据库管理系统在执行时由内到外执行，先执行括号内的子查询，再执行括号外的主查询，其中表子查询必须添加表别名。",
      "images": [],
      "source": "模拟题 1",
      "sourceNo": 31,
      "sub": 0
    },
    {
      "id": "M1-32",
      "type": "single",
      "topic": "SQL · 模拟题",
      "difficulty": 2,
      "stem": "子查询是SQL语句中常用语法，合理的使用子查询可以让代码更简洁。以下关于子查询，说法不正确的是（）",
      "options": [
        "表子查询必须添加表别名",
        "引用表子查询中的计算字段，必须添加列别名",
        "所有的连接查询都可以替换为子查询",
        "所有的子查询都可以替换为连接查询"
      ],
      "answer": [
        3
      ],
      "explanation": "当W HERE子句的查询条件是聚合函数时，子查询不能替换为连接查询。",
      "images": [],
      "source": "模拟题 1",
      "sourceNo": 32,
      "sub": 0
    },
    {
      "id": "M1-33",
      "type": "single",
      "topic": "SQL · 模拟题",
      "difficulty": 2,
      "stem": "使用“select*from表1INNER JOIN表2on表1.员工id=表2.员工id”语句对下边两个表进行查询，查询结果中应有几行数据？",
      "options": [
        "2",
        "3",
        "4",
        "5"
      ],
      "answer": [
        2
      ],
      "explanation": "当两个的对应关系为多对多的关系，即在连接两表的字段都有重复值时，内连接的结果只显示两表中满足条件的记录。",
      "images": [
        "data/images/img_f237b1e133.png"
      ],
      "source": "模拟题 1",
      "sourceNo": 33,
      "sub": 0
    },
    {
      "id": "M1-34",
      "type": "single",
      "topic": "SQL · 模拟题",
      "difficulty": 2,
      "stem": "使用SQL合并数据简单方便，以下关于SQL中UNION关键字的描述，不正确的是（）",
      "options": [
        "UNION合并数据集的字段个数必须相同",
        "UNION合并数据集的字段数据类型必须相同",
        "UNION合并数据集的字段顺序必须相同",
        "UNION合并后的数据集的行数是合并前的总行数"
      ],
      "answer": [
        3
      ],
      "explanation": "UNION对合并后的数据集去重，UNION ALL不去重，所以UNION去除重复值后的行数小于合并前的数据集的总行数。",
      "images": [],
      "source": "模拟题 1",
      "sourceNo": 34,
      "sub": 0
    },
    {
      "id": "M1-35",
      "type": "single",
      "topic": "SQL · 模拟题",
      "difficulty": 2,
      "stem": "SQL连接查询时，建⽴连接的连接条件可以有⼏个？",
      "options": [
        "一个",
        "两个",
        "多个",
        "一个或多个"
      ],
      "answer": [
        3
      ],
      "explanation": "连接查询时的连接条件可以是⼀个或多个。",
      "images": [],
      "source": "模拟题 1",
      "sourceNo": 35,
      "sub": 0
    },
    {
      "id": "M1-36",
      "type": "single",
      "topic": "SQL · 模拟题",
      "difficulty": 2,
      "stem": "别名可以让查询结果可读性增强。在SQL语句中，别名不能出现在哪个⼦句中呢？",
      "options": [
        "SELECT",
        "W HERE",
        "FROM",
        "JOIN"
      ],
      "answer": [
        1
      ],
      "explanation": "在SQL中可以设置表别名和列别名，SQL语句的执⾏顺序是FROM -->-->ON-->JOIN-->W HERE-->GROUPBY-->HAVING-->SELECT-->ORDERBY-->LIM IT，别名是在W HERE⼦句后计算的，所以W HERE⼦句中不能⽤列别名，FROM和JOIN⼦句中可以⽤表别名。",
      "images": [],
      "source": "模拟题 1",
      "sourceNo": 36,
      "sub": 0
    },
    {
      "id": "M1-37",
      "type": "single",
      "topic": "SQL · 模拟题",
      "difficulty": 2,
      "stem": "SQL语言中每个函数出现的位置都是有要求的，稍有错误就会导致语法错误或者结果数据的计算错误。SQL中的COUNT、SUM、AVG、MAX、MIN等函数，不可以出现在（）子句中。",
      "options": [
        "SELECT",
        "W HERE",
        "HAVING",
        "ORDERBY"
      ],
      "answer": [
        1
      ],
      "explanation": "由于SQL语句的执行顺序：FROM ->ON ->JOIN ->W HERE->GROUPBY->HAVING ->SELECT->DISTINCT->UNION ->ORDERBY->LIM IT，W HERE子句中不能用聚合函数。",
      "images": [],
      "source": "模拟题 1",
      "sourceNo": 37,
      "sub": 0
    },
    {
      "id": "M1-38",
      "type": "single",
      "topic": "SQL · 模拟题",
      "difficulty": 2,
      "stem": "某数据表中包含name字段，现要查找name字段中包含\"a\"的姓名，下面哪个选项获取的结果最准确（）",
      "options": [
        "nameLIKE’%a%’",
        "nameLIKE’a%’",
        "nameLIKE’%a’",
        "nameLIKE’_a%’"
      ],
      "answer": [
        0
      ],
      "explanation": "’%’可以匹配0个或多个字符，’_’可以匹配一个字符。因此D选项不如A选项匹配的范围广，比如“huater”这样的名字通过'%a%'可以匹配到，但是用'_a%'是匹配不到的。",
      "images": [
        "data/images/img_f237b1e133.png"
      ],
      "source": "模拟题 1",
      "sourceNo": 38,
      "sub": 0
    },
    {
      "id": "M1-39",
      "type": "single",
      "topic": "SQL · 模拟题",
      "difficulty": 2,
      "stem": "在SQL语句中我们判断数据是否在某个范围内可以使用BETWEEN关键字，现有语句X BETWEEN 10AND 20，下列与其等价的表达式是（）",
      "options": [
        "X>10ANDX<20",
        "X>10ANDX<=20",
        "X>=10ANDX<20",
        "X>=10ANDX<=20"
      ],
      "answer": [
        3
      ],
      "explanation": "⽐较运算符BETWEEN ...AND ...表示在某个范围值之间，包括范围值在内。",
      "images": [],
      "source": "模拟题 1",
      "sourceNo": 39,
      "sub": 0
    },
    {
      "id": "M1-40",
      "type": "single",
      "topic": "SQL · 模拟题",
      "difficulty": 2,
      "stem": "在SQL语言中对查询结果排序可以使用ORDERBY语句，在ORDERBY子句中如果指定了多个字段，则（）",
      "options": [
        "只按第一个字段排序",
        "只按最后一个字段排序",
        "按从左至右优先依次排序，前一个字段取值相同时，再按照后一个字段排序",
        "无法进行排序"
      ],
      "answer": [
        2
      ],
      "explanation": "orderby可以按照从左至右顺序多层级排序，所以答案是C。",
      "images": [],
      "source": "模拟题 1",
      "sourceNo": 40,
      "sub": 0
    },
    {
      "id": "M1-41",
      "type": "single",
      "topic": "SQL · 模拟题",
      "difficulty": 2,
      "stem": "数据库中的数据不要随意修改，如必须修改更新表中数据的命令是（）",
      "options": [
        "CLEAR",
        "UPDATE",
        "DELETE",
        "ADD"
      ],
      "answer": [
        1
      ],
      "explanation": "update是更新数据命令，clear用于清除sql语句和结果窗格，delete用于删除记录，add为添加字段命令，所以选B。",
      "images": [],
      "source": "模拟题 1",
      "sourceNo": 41,
      "sub": 0
    },
    {
      "id": "M1-42",
      "type": "single",
      "topic": "SQL · 模拟题",
      "difficulty": 2,
      "stem": "在SQL命令中关于删除命令DELETE的用法中，DELETEFROM后跟（）",
      "options": [
        "表名",
        "字段名",
        "记录行号",
        "数据库名称"
      ],
      "answer": [
        0
      ],
      "explanation": "deletefrom+表名，所以选A。",
      "images": [],
      "source": "模拟题 1",
      "sourceNo": 42,
      "sub": 0
    },
    {
      "id": "M1-43",
      "type": "single",
      "topic": "SQL · 模拟题",
      "difficulty": 2,
      "stem": "SQL语言可细分为数据定义语言、数据操作语言、数据控制语言、数据查询语言，下面哪项不属于数据操作语言（）",
      "options": [
        "INSERT",
        "UPDATE",
        "ALTER",
        "DELETE"
      ],
      "answer": [
        2
      ],
      "explanation": "alter是修改对象属性的命令属于DDL语言，所以C是错误描述。",
      "images": [],
      "source": "模拟题 1",
      "sourceNo": 43,
      "sub": 0
    },
    {
      "id": "M1-44",
      "type": "single",
      "topic": "SQL · 模拟题",
      "difficulty": 2,
      "stem": "向数据库的表中添加数据时必须小心谨慎，使用关系型数据库向数据表中添加数据时应注意（）",
      "options": [
        "字段的个数和添加的数据取值个数可以不一致",
        "字段的顺序和添加的数据取值的顺序可以不一致",
        "字段的数据类型和添加的数据取值的数据类型可以不一致",
        "以上都不对"
      ],
      "answer": [
        3
      ],
      "explanation": "字段和添加数据的字段个数，数据类型，字段顺序都要一致才能正确添加，所以选D。",
      "images": [],
      "source": "模拟题 1",
      "sourceNo": 44,
      "sub": 0
    },
    {
      "id": "M1-45",
      "type": "single",
      "topic": "SQL · 模拟题",
      "difficulty": 2,
      "stem": "完整性约束是为了防止不符合规范的数据进入数据库，在用户对数据进行插入、修改、删除等操作时，DBM S自动按照一定的约束条件对数据进行监测，使不符合规范的数据不能进入数据库，以确保数据库中存储的数据正确、有效、相容。请问关系型数据库的完整性约束条件有（）。",
      "options": [
        "主键约束",
        "非空约束",
        "唯一约束",
        "以上都是"
      ],
      "answer": [
        3
      ],
      "explanation": "完整性约束条件可以对字段进行限制，规定字段内容。",
      "images": [],
      "source": "模拟题 1",
      "sourceNo": 45,
      "sub": 0
    },
    {
      "id": "M1-46",
      "type": "single",
      "topic": "SQL · 模拟题",
      "difficulty": 2,
      "stem": "分析师小A想要在数据表中查询名称里包含“新款”的产品。那么在进行查询时，可以选择以下哪种方式用来进行模糊匹配？",
      "options": [
        "like",
        "<>",
        "distinct",
        "between"
      ],
      "answer": [
        0
      ],
      "explanation": "可以通过使用like‘%字符串%’的形式来进行模糊匹配，寻找包含字符串取值的所有记录。",
      "images": [],
      "source": "模拟题 1",
      "sourceNo": 46,
      "sub": 0
    },
    {
      "id": "M1-47",
      "type": "single",
      "topic": "SQL · 模拟题",
      "difficulty": 2,
      "stem": "删除数据表中的数据有多种方法，在以下SQL语句中删除表中所有数据但保留表结构的命令是（）",
      "options": [
        "DELETE",
        "DROP",
        "CLEAR",
        "REM ORE"
      ],
      "answer": [
        0
      ],
      "explanation": "Delete是删除记录但不删除数据库对象，所以选A。",
      "images": [],
      "source": "模拟题 1",
      "sourceNo": 47,
      "sub": 0
    },
    {
      "id": "M1-48",
      "type": "single",
      "topic": "SQL · 模拟题",
      "difficulty": 2,
      "stem": "在关系型数据库中，最小的存储单位是（）",
      "options": [
        "数据库",
        "表",
        "字段",
        "记录"
      ],
      "answer": [
        2
      ],
      "explanation": "数据库存储层级自上而下分别是数据库、数据表、字段，字段是最小存储单位，所以选C。",
      "images": [],
      "source": "模拟题 1",
      "sourceNo": 48,
      "sub": 0
    },
    {
      "id": "M1-49",
      "type": "single",
      "topic": "SQL · 模拟题",
      "difficulty": 2,
      "stem": "想要将不同数据表中的数据进行关联时，我们可以采用表的横向连接。以下不是sql表横向连接方式的是（）",
      "options": [
        "rightjoin",
        "leftjoin",
        "union",
        "fulljoin"
      ],
      "answer": [
        2
      ],
      "explanation": "C是纵向连接，不是横向连接命令，所以选C。",
      "images": [],
      "source": "模拟题 1",
      "sourceNo": 49,
      "sub": 0
    },
    {
      "id": "M1-50",
      "type": "single",
      "topic": "SQL · 模拟题",
      "difficulty": 2,
      "stem": "对student1和student2两张表进行INNER JOIN连接后，形成的新表中（）",
      "options": [
        "一定包含student1中的所有行，不一定包含student2中的所有行",
        "不一定包含student1中的所有行，一定包含student2中的所有行",
        "一定包含student1中的所有行，一定包含student2中的所有行",
        "不一定包含student1中的所有行，不一定包含student2中的所有行"
      ],
      "answer": [
        3
      ],
      "explanation": "InnerJoin只匹配两表中满足条件的记录，所以D是正确选项，A是左连接，B是右连接，C是全连接的描述",
      "images": [],
      "source": "模拟题 1",
      "sourceNo": 50,
      "sub": 0
    },
    {
      "id": "M1-87",
      "type": "multiple",
      "topic": "SQL · 模拟题",
      "difficulty": 3,
      "stem": "在SQL语言中有许多关键字代表不同数据类型以处理各类数据，以下不代表文本类型的关键字是（）",
      "options": [
        "FLOAT",
        "INT",
        "CHAR",
        "DECIMAL"
      ],
      "answer": [
        0,
        1,
        3
      ],
      "explanation": "FLOAT:浮点型，INT：整数型，CHAR：文本型，DECIMAL：定点型。",
      "images": [],
      "source": "模拟题 1",
      "sourceNo": 87,
      "sub": 0
    },
    {
      "id": "M1-88",
      "type": "multiple",
      "topic": "SQL · 模拟题",
      "difficulty": 3,
      "stem": "SQL中有许多连接查询关键字，可以完成不同业务需求下的合并查询，下面哪些查询关键字能保留被连接两表的全部信息（）",
      "options": [
        "innerjoin",
        "leftjoin",
        "fulljoin",
        "unionall"
      ],
      "answer": [
        2,
        3
      ],
      "explanation": "FULL JOIN为横向连接，保留两张表的全部信息。UNION ALL为纵向连接，且不去除重复记录。",
      "images": [],
      "source": "模拟题 1",
      "sourceNo": 88,
      "sub": 0
    },
    {
      "id": "M1-89",
      "type": "multiple",
      "topic": "SQL · 模拟题",
      "difficulty": 3,
      "stem": "某数据库中t1表有city字段，在以下语句中，哪些能查询t1表中北京和上海的相关记录（）？",
      "options": [
        "select*from t1wherecity_name=\"北京\"orcity_name=\"上海\";",
        "select*from t1wherecity_name=\"北京\"andcity_name=\"上海\";",
        "select*from t1wherecity_namein(\"北京\",\"上海\");",
        "select*from t1wherecity_namein\"北京\"or\"上海\";"
      ],
      "answer": [
        0,
        2
      ],
      "explanation": "D为语法错误，B中and表示城市名即等于“北京”且又等于“上海”的记录，不符合题意，故正确答案为AC。",
      "images": [],
      "source": "模拟题 1",
      "sourceNo": 89,
      "sub": 0
    },
    {
      "id": "M1-90",
      "type": "multiple",
      "topic": "SQL · 模拟题",
      "difficulty": 3,
      "stem": "在CREATETABLE语句中实现完整性约束的有",
      "options": [
        "NOTNULL",
        "PRIM ARYKEY",
        "DEFAULT",
        "UNIQUE"
      ],
      "answer": [
        0,
        1,
        2,
        3
      ],
      "explanation": "为了保证数据的完整性，可以通过四种方式来实现，约束、规则、默认值、触发器。题干说的是“在CREATETABLE语句中实现完整性约束的有”，所以只能从约束性条件选择完整性约束包括：主键约束（PRIM ARYKEY）、外键约束（FOREIGN KEY）、唯一约束（UNIQUE）、非空约束（NOTNULL）、检查约束（CHECK）、默认约束（DEFAULT）、自动增长约束（AUTO_INCREM ENT）。",
      "images": [],
      "source": "模拟题 1",
      "sourceNo": 90,
      "sub": 0
    },
    {
      "id": "M1-91",
      "type": "multiple",
      "topic": "SQL · 模拟题",
      "difficulty": 3,
      "stem": "INT型数据是数据库中经常需要用到的一类数据。以下可以对INT型数据使用的SQL函数有（）",
      "options": [
        "round",
        "max",
        "abs",
        "concat"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explanation": "concat函数用来处理字符串数据。",
      "images": [],
      "source": "模拟题 1",
      "sourceNo": 91,
      "sub": 0
    },
    {
      "id": "M1-92",
      "type": "multiple",
      "topic": "SQL · 模拟题",
      "difficulty": 3,
      "stem": "关系型数据库中表与表之间可以横向连接也可以纵向连接，以下连接中属于表的横向连接的有（）",
      "options": [
        "innerjoin",
        "leftjoin",
        "rightjoin",
        "union"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explanation": "union属于表的纵向连接。",
      "images": [],
      "source": "模拟题 1",
      "sourceNo": 92,
      "sub": 0
    },
    {
      "id": "M1-102",
      "type": "single",
      "topic": "SQL · 模拟题",
      "difficulty": 2,
      "stem": "以下是某电商平台用于记录交易行为与交易详情信息的订单表与订单详情表，请根据表中信息回答以下问题：两表连接后使用左连接进行查询后的总行数是（）",
      "options": [
        "5",
        "6",
        "4",
        "8"
      ],
      "answer": [
        2
      ],
      "explanation": "使用订单ID连接两表后，左表订单表为主表时，a01项一行，a02项一行，a03项两行，共4行连接结果。",
      "images": [
        "data/images/img_979545d3bc.png",
        "data/images/img_2be349e9e8.png"
      ],
      "source": "模拟题 1",
      "sourceNo": 102,
      "sub": 0
    },
    {
      "id": "M1-105-1",
      "type": "single",
      "topic": "SQL · 模拟题",
      "difficulty": 2,
      "stem": "建立如下数据库表：CREATETABLEdepartment(departidintnotnullprimarykey,deptnamevarchar(20)notnull); CREATE TABLE employee(employeeid intnotnull,deptid intnotnull,ename varchar(20)not null,jobvarchar(10),saldecimal(10,2)); 要想保证employee表中每一个雇员是唯一的,且只能属于在department表中已经存在的部门，最有效的做法是（）",
      "options": [
        "把employeeid和deptid设为联合主键",
        "把employeeid设为主键，同时在deptid列上创建一个外键约束",
        "把employeeid设为主键，同时在deptid列上创建一个唯一约束",
        "在deptid列上创建一个唯一约束，同时在deptid列上创建一个外键约束"
      ],
      "answer": [
        1
      ],
      "explanation": "要想保证employee表中每一个雇员是唯一的，把employeeid设为主键或唯一约束。每个雇员只能属于在department表中已经存在的部门，在deptid列上创建一个外键约束。",
      "images": [
        "data/images/img_2be349e9e8.png",
        "data/images/img_979545d3bc.png",
        "data/images/img_350aa6a2b3.png",
        "data/images/img_85b8914497.png"
      ],
      "source": "模拟题 1",
      "sourceNo": 105,
      "sub": 1
    },
    {
      "id": "M1-106-1",
      "type": "single",
      "topic": "SQL · 模拟题",
      "difficulty": 2,
      "stem": "建立如下数据库表：CREATETABLEdepartment(departidintnotnullprimarykey,deptnamevarchar(20)notnull); CREATE TABLE employee(employeeid intnotnull,deptid intnotnull,ename varchar(20)not null,jobvarchar(10),saldecimal(10,2)); 以下SQL语句中，错误的是（）",
      "options": [
        "SELECTAVG(sal)FROM employee;",
        "SELECTdeptid,AVG(sal)FROM employeeGROUPBYdeptid;",
        "SELECTdeptid,job,AVG(sal)FROM employeeGROUPBYdeptid,job;",
        "SELECTdeptid,AVG(sal)FROM employeeGROUPBYdeptidHAVING job=’clerk’;"
      ],
      "answer": [
        3
      ],
      "explanation": "HAVING子句中的筛选字段必须是可以出现在分组结果中的字段。",
      "images": [],
      "source": "模拟题 1",
      "sourceNo": 106,
      "sub": 1
    },
    {
      "id": "M1-107-1",
      "type": "single",
      "topic": "SQL · 模拟题",
      "difficulty": 2,
      "stem": "下表为某电商用来记录购买信息时使用的订单表，请参照下表内容回答问题： 应用上表所示信息，选择计算所有客户购买金额的总平均金额时应使用的正确汇总函数是（）",
      "options": [
        "average(客户名称)",
        "average(产品金额)",
        "sum(产品金额)/count(客户名称)",
        "sum(产品金额)/distinctcount(客户名称)"
      ],
      "answer": [
        3
      ],
      "explanation": "订单表中一个客户对应多笔订单，所以不能直接用average对单号为主键的订单表求总平均值，应使用总合计/总客户个数的方法计算客户总平均值，统计客户数量时应使用去重计算方式求不重复顾客数，所以正确答案是D。",
      "images": [
        "data/images/img_350aa6a2b3.png",
        "data/images/img_85b8914497.png",
        "data/images/img_2be349e9e8.png"
      ],
      "source": "模拟题 1",
      "sourceNo": 107,
      "sub": 1
    },
    {
      "id": "M1-108-1",
      "type": "single",
      "topic": "SQL · 模拟题",
      "difficulty": 2,
      "stem": "下表为某电商用来记录购买信息时使用的订单表，请参照下表内容回答问题： 根据上表数据计算所有订单的总平均金额是（）",
      "options": [
        "400",
        "500",
        "600",
        "800"
      ],
      "answer": [
        2
      ],
      "explanation": "订单的总平均=订单总金额/非重复订单数，所以结果是600。",
      "images": [
        "data/images/img_350aa6a2b3.png",
        "data/images/img_85b8914497.png",
        "data/images/img_2be349e9e8.png"
      ],
      "source": "模拟题 1",
      "sourceNo": 108,
      "sub": 1
    },
    {
      "id": "M1-121-1",
      "type": "single",
      "topic": "SQL · 模拟题",
      "difficulty": 2,
      "stem": "表t1中有id，name，salary三列，如果t1是一个论坛的发帖信息表，id是发帖人的编号，name是帖子的标题，salary是每次发帖论坛奖励的分数。 表示更新t1表中字段内容的语句是（）",
      "options": [
        "createtablet1（idint，namechar（30），salaryint）;",
        "droptablet1;",
        "createview v_t1asselectid,namefrom t1;",
        "updatet1setname=’lixiaoming’whereid=100;"
      ],
      "answer": [
        3
      ],
      "explanation": "UPDATE… SET…语句用于修改表中字段内容。",
      "images": [
        "data/images/img_91b13a4010.png",
        "data/images/img_9e930f1d91.png"
      ],
      "source": "模拟题 1",
      "sourceNo": 121,
      "sub": 1
    },
    {
      "id": "M1-122-1",
      "type": "single",
      "topic": "SQL · 模拟题",
      "difficulty": 2,
      "stem": "表t1中有id，name，salary三列，如果t1是一个论坛的发帖信息表，id是发帖人的编号，name是帖子的标题，salary是每次发帖论坛奖励的分数。 查看t1表中id等于10的行",
      "options": [
        "selectidfrom t1id=10;",
        "selectidfrom t1whereid=10;",
        "selectidfrom t1id10;",
        "selectidfrom t1whereid10;"
      ],
      "answer": [
        1
      ],
      "explanation": "查看特定的行时，需要使用W HERE+条件子句的形式对数据输出结构进行约束。",
      "images": [
        "data/images/img_91b13a4010.png",
        "data/images/img_9e930f1d91.png"
      ],
      "source": "模拟题 1",
      "sourceNo": 122,
      "sub": 1
    },
    {
      "id": "M1-124-1",
      "type": "single",
      "topic": "SQL · 模拟题",
      "difficulty": 2,
      "stem": "表t1中有id，name，salary三列，如果t1是一个论坛的发帖信息表，id是发帖人的编号，name是帖子的标题，salary是每次发帖论坛奖励的分数。 显示发帖数超过5个的语句是（）",
      "options": [
        "selectid，count（name）from t1groupbyid;",
        "selectid，count（name）from t1groupbyidhavingcount（name）>5;",
        "selectid，count（name）from t1groupbyidhavingcount（name）>5orderbycount（name）;",
        "selectid，count（name）from t1whereid>100groupbyid;"
      ],
      "answer": [
        1
      ],
      "explanation": "每个分组计算发帖个数（count（name））之后，我们希望输出结果大于5（count（name）>5）。这里还是比较好理解的，难度在于对having的理解。我们平时用到条件子句时，它前面的关键词都是where，而这里用的是having。在使用GROUPBY对数据进行分组时需要使用HAVING作为限制条件的关键词。",
      "images": [
        "data/images/img_91b13a4010.png",
        "data/images/img_9e930f1d91.png",
        "data/images/img_6e5b637233.png",
        "data/images/img_b5dd801255.png"
      ],
      "source": "模拟题 1",
      "sourceNo": 124,
      "sub": 1
    },
    {
      "id": "M2-60",
      "type": "single",
      "topic": "SQL · 模拟题",
      "difficulty": 2,
      "stem": "在描述电商平台客户交易详情中，针对单号+产品号为主键的交易详情表求交易次数应使用（）？",
      "options": [
        "COUNT(单号)",
        "COUNT(产品号)",
        "DISTINCTCOUNT(单号)",
        "DISTINCTCOUNT(产品号)"
      ],
      "answer": [
        2
      ],
      "explanation": "主键中包含单号及产品号，单号为交易记录单位，有重复值，所以对单号去重才能得到不同单号也就是不同交易的数量，所以选C。",
      "images": [],
      "source": "模拟题 2",
      "sourceNo": 60,
      "sub": 0
    },
    {
      "id": "M2-63",
      "type": "single",
      "topic": "SQL · 模拟题",
      "difficulty": 2,
      "stem": "在记录某电商交易行为内容的订单表中求客户购买金额总平均值应使用的公式是（客户有多次购买行为）（）？",
      "options": [
        "SUM /COUNT",
        "直接用Average",
        "SUM/DISTINCTCOUNT",
        "SUM /AVERAGE"
      ],
      "answer": [
        2
      ],
      "explanation": "客户有多次购买行为时，客户数小于订单数，不能直接用average计算客户平均值，应用总金额/不重复客户数，所以选C。",
      "images": [],
      "source": "模拟题 2",
      "sourceNo": 63,
      "sub": 0
    },
    {
      "id": "M2-65",
      "type": "single",
      "topic": "SQL · 模拟题",
      "difficulty": 2,
      "stem": "某电商的每笔交易信息逐行记录在订单表中，在订单表中能否使用average求客户购买金额的总平均值（）？",
      "options": [
        "可以",
        "不行",
        "无多次购物行为的客户存在时可以",
        "有多次购物行为的客户存在时可以"
      ],
      "answer": [
        2
      ],
      "explanation": "一个客户只有一次购买行为时，客户平均=订单平均，可以直接用average计算平均值，答案是C。",
      "images": [],
      "source": "模拟题 2",
      "sourceNo": 65,
      "sub": 0
    },
    {
      "id": "M2-101-1",
      "type": "single",
      "topic": "SQL · 模拟题",
      "difficulty": 2,
      "stem": "现有订单表orders,包含字段:订单号order_idvarchar(10),产品编号p_idvarchar(10),产品类型typevarchar(20),金额amountdecimal(10,2)。 在数据库中，以下表名orders和字段名amount的使用，正确的是",
      "options": [
        "orders.amount",
        "orders_amount",
        "orders$amount",
        "orders[amount]"
      ],
      "answer": [
        0
      ],
      "explanation": "数据库中的限定符为“.”。",
      "images": [],
      "source": "模拟题 2",
      "sourceNo": 101,
      "sub": 1
    },
    {
      "id": "M2-101-2",
      "type": "single",
      "topic": "SQL · 模拟题",
      "difficulty": 2,
      "stem": "现有订单表orders,包含字段:订单号order_idvarchar(10),产品编号p_idvarchar(10),产品类型typevarchar(20),金额amountdecimal(10,2)。 与表达式\"\"产品类型NOTIN (‘a’,’b’)\"\"功能相同的表达式是",
      "options": [
        "产品类型＝’a’AND产品类型＝’b’",
        "产品类型!＝’a’OR产品类型=’b’",
        "产品类型=’a’OR产品类型!＝’b’",
        "产品类型!＝’a’AND产品类型!＝’b’"
      ],
      "answer": [
        3
      ],
      "explanation": "NOTIN表示不在其中，即不等于其中任何一个。",
      "images": [],
      "source": "模拟题 2",
      "sourceNo": 101,
      "sub": 2
    },
    {
      "id": "M2-102-1",
      "type": "single",
      "topic": "SQL · 模拟题",
      "difficulty": 2,
      "stem": "student表中有4个字段：StudentID（学生编号）,Class（班级），CourseID（课程编号），Score（分数）。 student表中记录了同学每一次考试的成绩。那么以下哪组sql代码取数的结果中，StudentID字段取值不会出现重复",
      "options": [
        "selectStudentID,max(score)from studentgroupbyStudentID;",
        "selectdistinctStudentID,Scorefrom student;",
        "selectStudentID from student;",
        "selectStudentID from studentwherestudentIDisnotnull;"
      ],
      "answer": [
        0
      ],
      "explanation": "A选项按StudentID字段分组后的结果中StudentID字段不会出现重复值。",
      "images": [],
      "source": "模拟题 2",
      "sourceNo": 102,
      "sub": 1
    },
    {
      "id": "M2-102-2",
      "type": "single",
      "topic": "SQL · 模拟题",
      "difficulty": 2,
      "stem": "student表中有4个字段：StudentID（学生编号）,Class（班级），CourseID（课程编号），Score（分数）。 以下关于DISTINCT的⽤法，不正确的是",
      "options": [
        "SELECTDISTINCTStudentID FROM student;",
        "SELECTDISTINCTStudentID,ClassFROM student;",
        "SELECTStudentID,DISTINCTClassFROM student;",
        "SELECTCOUNT(DISTINCTStudentID)FROM student;"
      ],
      "answer": [
        2
      ],
      "explanation": "DISTINCT关键字可以对一个或多个字段去重，也可以结合COUNT函数进行去重计数，但是DISTINCT关键字必须位于第一个字段的前面。",
      "images": [],
      "source": "模拟题 2",
      "sourceNo": 102,
      "sub": 2
    },
    {
      "id": "M2-103-1",
      "type": "single",
      "topic": "SQL · 模拟题",
      "difficulty": 2,
      "stem": "数据库中有两张表，users表中有三个字段(user_id,user_name,create_at)，orders表中有三个字段(order_id,user_id,amount)。 查询users表中存在而orders表中不存在的user_id",
      "options": [
        "selectusers.user_idfrom usersleftjoinordersonusers.user_id=orders.user_id;",
        "selectusers.user_idfrom usersrightjoinordersonusers.user_id=orders.user_id;",
        "selectusers.user_idfrom usersleftjoinordersonusers.user_id=orders.user_idwhere orders.user_idisnull;",
        "selectusers.user_idfrom usersrightjoinordersonusers.user_id=orders.user_idwhere users.user_idisnull;"
      ],
      "answer": [
        2
      ],
      "explanation": "A以users为主表左连接，返回users表中所有的user_id。B以orders为主表右连接，返回orders表中所有的user_id。D以orders为主表右连接并筛选users表中user_id为空的记录，返回的是orders表中存在而users表中不存在的user_id。而C以users为主表左连接并筛选orders表中user_id为空的记录，返回即是users表中存在而orders表中不存在的user_id。",
      "images": [
        "data/images/img_33defbd4ac.png"
      ],
      "source": "模拟题 2",
      "sourceNo": 103,
      "sub": 1
    },
    {
      "id": "M2-103-2",
      "type": "single",
      "topic": "SQL · 模拟题",
      "difficulty": 2,
      "stem": "数据库中有两张表，users表中有三个字段(user_id,user_name,create_at)，orders表中有三个字段(order_id,user_id,amount)。 运行以下SQL查询语句，哪句不会报错",
      "options": [
        "selectuser_id,avg(amount)from orderswhereavg(amount)>2000;",
        "selectuser_id,avg(amount)from ordersgroupbyuser_idwhereavg(amount)>2000;",
        "selectuser_id,avg(amount)from orderswhereavg(amount)>2000groupbyuser_id;",
        "selectuser_id,avg(amount)from ordersgroupbyuser_idhavingavg(amount)>2000;"
      ],
      "answer": [
        3
      ],
      "explanation": "查询语句的书写顺序中，where子句应该在groupby子句之前，且where子句中不能用聚合函数。",
      "images": [
        "data/images/img_33defbd4ac.png"
      ],
      "source": "模拟题 2",
      "sourceNo": 103,
      "sub": 2
    },
    {
      "id": "M2-110-1",
      "type": "single",
      "topic": "SQL · 模拟题",
      "difficulty": 2,
      "stem": "表t1中有id，name，salary三列，如果t1是一个论坛的发帖信息表，id是发帖人的编号，name是帖子的标题，salary是每次发帖论坛奖励的分数。 表示更新t1表中字段内容的语句是",
      "options": [
        "createtablet1(idint,namechar(30),salaryint);",
        "droptablet1;",
        "createview v_t1asselectid,namefrom t1;",
        "updatet1setname=’lixiaoming’whereid=100;"
      ],
      "answer": [
        3
      ],
      "explanation": "UPDATE… SET…语句用于修改表中字段内容。",
      "images": [
        "data/images/img_db23f9dd42.png",
        "data/images/img_9cc4275f39.png",
        "data/images/img_cbe8065f56.png"
      ],
      "source": "模拟题 2",
      "sourceNo": 110,
      "sub": 1
    },
    {
      "id": "M2-110-3",
      "type": "single",
      "topic": "SQL · 模拟题",
      "difficulty": 2,
      "stem": "表t1中有id，name，salary三列，如果t1是一个论坛的发帖信息表，id是发帖人的编号，name是帖子的标题，salary是每次发帖论坛奖励的分数。 显示每个会员发了几个帖子的语句是",
      "options": [
        "selectid,count(name)from t1groupbyid;",
        "selectid,count(name)from t1groupbyidhavingcount(name)>5;",
        "selectid,count(name)from t1groupbyidhavingcount(name)>5orderbycount(name);",
        "selectid,count(name)from t1whereid>100groupbyid;"
      ],
      "answer": [
        0
      ],
      "explanation": "id是发帖人的编号，是唯一的，我们想知道每个会员的发帖数，groupbyid----按照id分组，就是必然选择。count(name)是对按照id分组之后的结果计算name的个数。",
      "images": [
        "data/images/img_db23f9dd42.png",
        "data/images/img_cbe8065f56.png"
      ],
      "source": "模拟题 2",
      "sourceNo": 110,
      "sub": 3
    },
    {
      "id": "M2-110-4",
      "type": "single",
      "topic": "SQL · 模拟题",
      "difficulty": 2,
      "stem": "表t1中有id，name，salary三列，如果t1是一个论坛的发帖信息表，id是发帖人的编号，name是帖子的标题，salary是每次发帖论坛奖励的分数。 显示发帖数超过5个的语句是",
      "options": [
        "selectid,count(name)from t1groupbyidhavingid>5;",
        "selectid,count(name)from t1groupbyidhavingcount(name)>5;",
        "selectid,count(name)from t1groupbyidhavingname>5;",
        "selectid,count(name)from t1whereid>5groupbyid;"
      ],
      "answer": [
        1
      ],
      "explanation": "每个分组计算发帖个数（count(name)）之后，我们希望输出结果大于5（count(name)>5）。这里还是比较好理解的，难度在于对having的理解。我们平时用到条件子句时，它前面的关键词都是where，而这里用的是having。在使用GROUPBY对数据进行分组时需要使用HAVING作为限制条件的关键词。",
      "images": [
        "data/images/img_db23f9dd42.png",
        "data/images/img_cbe8065f56.png"
      ],
      "source": "模拟题 2",
      "sourceNo": 110,
      "sub": 4
    },
    {
      "id": "M3-20",
      "type": "single",
      "topic": "SQL · 模拟题",
      "difficulty": 2,
      "stem": "（）是用来管理数据库的软件，对数据库进行统一的管理和控制，以保证数据库的安全性。",
      "options": [
        "DBM S",
        "DB",
        "DBS",
        "DBA"
      ],
      "answer": [
        0
      ],
      "explanation": "数据库管理系统（DataBaseM anagementSystem）是用于管理数据库的软件，它对数据库进行统一的管理和控制，以保证数据库的安全性和完整性。",
      "images": [],
      "source": "模拟题 3",
      "sourceNo": 20,
      "sub": 0
    },
    {
      "id": "M3-21",
      "type": "single",
      "topic": "SQL · 模拟题",
      "difficulty": 2,
      "stem": "对于表emp(empno,ename,sal,deptno)，其字段分别表示员工的工号、姓名、工资和所在部门的编号；表dept(deptno,dname)，其字段分别表示部门的编号和部门名称。以下关于外键约束的描述，正确的是（）？",
      "options": [
        "设置emp表中的empno为外键约束",
        "设置emp表中的deptno为外键约束",
        "设置dept表中的deptno为外键约束",
        "无法设置外键约束"
      ],
      "answer": [
        1
      ],
      "explanation": "按照表emp和dept的对应关系，一个部门可以有多个员工，而一个员工只属于某一个部门；因此，可以设置emp表中的empno为主键约束，deptno为外键约束；也可以设置dept表中的deptno为主键约束。",
      "images": [],
      "source": "模拟题 3",
      "sourceNo": 21,
      "sub": 0
    },
    {
      "id": "M3-22",
      "type": "single",
      "topic": "SQL · 模拟题",
      "difficulty": 2,
      "stem": "只修改列的数据类型的指令是（）？",
      "options": [
        "altertable...altercolumn",
        "altertable...modifycolumn…",
        "altertable...update...",
        "altertable...updatecolumn…"
      ],
      "answer": [
        1
      ],
      "explanation": "修改表中某个字段的数据类型的语法：altertable表名modify字段名新数据类型。",
      "images": [],
      "source": "模拟题 3",
      "sourceNo": 22,
      "sub": 0
    },
    {
      "id": "M3-23",
      "type": "single",
      "topic": "SQL · 模拟题",
      "difficulty": 2,
      "stem": "使用sql命令将学生表student中的学生年龄age字段的值增加1岁，应该使用的命令是（）",
      "options": [
        "updatesetagewithage+1",
        "replaceagewithage+1",
        "updatestudentsetage=age+1",
        "updatestudentagewithage+1"
      ],
      "answer": [
        2
      ],
      "explanation": "修改表中某个字段值的语法：update表名set字段名=计算公式。",
      "images": [],
      "source": "模拟题 3",
      "sourceNo": 23,
      "sub": 0
    },
    {
      "id": "M3-24",
      "type": "single",
      "topic": "SQL · 模拟题",
      "difficulty": 2,
      "stem": "数据库管理系统中（）功能实现对数据的插入、修改和删除。",
      "options": [
        "数据定义",
        "数据操作",
        "数据库的运行管理",
        "数据库的建立与维护"
      ],
      "answer": [
        1
      ],
      "explanation": "数据操作语言用于操作数据库表中的记录，包括插入、修改和删除记录的操作。",
      "images": [],
      "source": "模拟题 3",
      "sourceNo": 24,
      "sub": 0
    },
    {
      "id": "M3-25",
      "type": "single",
      "topic": "SQL · 模拟题",
      "difficulty": 2,
      "stem": "以下运算符中优先级最低的是（）？",
      "options": [
        "+",
        ">",
        "and",
        "or"
      ],
      "answer": [
        3
      ],
      "explanation": "运算符的优先级排序：+、>、and、or。",
      "images": [],
      "source": "模拟题 3",
      "sourceNo": 25,
      "sub": 0
    },
    {
      "id": "M3-26",
      "type": "single",
      "topic": "SQL · 模拟题",
      "difficulty": 2,
      "stem": "检索销量表中销量最好的商品id和销量，下列SQL语句正确的是（）？",
      "options": [
        "SELECT商品id,销量FROM销量表W HERE销量=M AX(销量)",
        "SELECT商品id,MAX(销量)FROM销量表GROUPBY销量",
        "SELECT商品id,MAX(销量)FROM销量表GROUPBY商品id",
        "SELECT商品id,销量FROM销量表W HERE销量=(SELECTMAX(销量)FROM销量表）"
      ],
      "answer": [
        3
      ],
      "explanation": "第一步先查询最高销量是多少：SELECTM AX(销量)FROM销量表；将第一步的查询结果作为筛选条件，第二步再查询满足条件的商品id和销量；因此需要用到子查询进行条件筛选。",
      "images": [],
      "source": "模拟题 3",
      "sourceNo": 26,
      "sub": 0
    },
    {
      "id": "M3-27",
      "type": "single",
      "topic": "SQL · 模拟题",
      "difficulty": 2,
      "stem": "假定学生信息表是S(SNo,SName,Sex,Age),课程信息表是C(CNo,CName,Teacher),学生选课信息表是SC(SNo,CNo,Grade)，一个学生可以选修多门课程，一门课程可以有多个学生选修，有的学生没有选课，有的课程没有学生选课，要查找所有学生的学号以及选修的课程号，正确的SQL语句是（）？",
      "options": [
        "SELECTSNO,CNOFROM GRADE;",
        "SELECTS.SNO,CNOFROM SINNERJOIN SCON S.SNO=SC.SNO;",
        "SELECTS.SNO,CNOFROM SOUTERJOIN SCON S.SNO=SC.SNO;",
        "SELECTS.SNO,CNOFROM SLEFTJOIN SCON S.SNO=SC.SNO;"
      ],
      "answer": [
        3
      ],
      "explanation": "要查找所有学生的学号以及选修的课程号，将所有学生所在的学生信息表S作为主表，与被选修的课程所在的学生选课信息表SC进行表连接，以上选项中只有D选项是将S作为主表进行横向连接。",
      "images": [],
      "source": "模拟题 3",
      "sourceNo": 27,
      "sub": 0
    },
    {
      "id": "M3-28",
      "type": "single",
      "topic": "SQL · 模拟题",
      "difficulty": 2,
      "stem": "有关系S(SNO,SNAME,SDEPT,SAGE)，C(CNO,CNAME)，SC(SNO,CNO,GRADE)。其中SNO是学生号，SNAME是学生姓名，SDEPT是系别,SAGE是学生年龄，CNO是课程号，CNAME是课程名称，GRADE是成绩。要查询“计算机”系的没有不及格成绩的学生学号和姓名（）？",
      "options": [
        "SELECT Sno,Sname FROM SW HERE Sdept='计算机’INTERSECTSELECT Sno,Sname FROM SCW HEREGRADE>=60;",
        "SELECT Sno,Sname FROM SW HERE Sdept='计算机’and Sno notin(SELECT SNO FROM SC W HEREGRADE<60);",
        "SELECT Sno,Sname FROM SW HERE Sdept='计算机’EXCEPTSELECT SNO FROM SCW HERE GRADE<60;",
        "SELECTSno,SnameFROM SW HERESdept='计算机’andsnoin(SELECTSNO FROM SCW HERE GRADE>=60);"
      ],
      "answer": [
        1
      ],
      "explanation": "第一步先查询成绩不及格的学生学号：SELECTSNO FROM SCW HEREGRADE<60；将第一步的查询结果作为筛选条件，第二步再查询满足条件的记录，即“计算机”系且成绩及格的学生学号和姓名，因此正确答案为B选项。",
      "images": [],
      "source": "模拟题 3",
      "sourceNo": 28,
      "sub": 0
    },
    {
      "id": "M3-29",
      "type": "single",
      "topic": "SQL · 模拟题",
      "difficulty": 2,
      "stem": "假定学生信息表是student(sid,sname,sex,age),课程信息表是course(cid,cname,teacher), 学生选课信息表是sc(sid,cid,grade)，查询没有参加考试的学生名单，以下语句正确的是（）？",
      "options": [
        "selectsnamefrom studentwheresidin(selectsidfrom sc);",
        "selectsnamefrom studentwheresidnotin(selectsidfrom sc);",
        "selectsnamefrom student;",
        "selectsidfrom sc;"
      ],
      "answer": [
        1
      ],
      "explanation": "第一步在sc表中先查询参加考试的学生学号：selectsidfrom sc；将第一步的查询结果作为筛选条件，第二步再查询满足条件的学生，即student表中排除参加了考试的学生，剩下的就是没有参加考试的学生名单。",
      "images": [],
      "source": "模拟题 3",
      "sourceNo": 29,
      "sub": 0
    },
    {
      "id": "M3-30",
      "type": "single",
      "topic": "SQL · 模拟题",
      "difficulty": 2,
      "stem": "下列函数语句得不到相同数值结果的选项是（）？",
      "options": [
        "SELECTROUND(2.35)",
        "SELECTROUND(1.96,1)",
        "SELECTTRUNCATE(1.99,1)",
        "SELECTTRUNCATE(2.83,0)"
      ],
      "answer": [
        2
      ],
      "explanation": "TRUNCATE(X,D)函数对指定的数字进行截取。X表示需要处理的数字,D表示需要截取的位数。如果D为零,则返回的数字不含小数。C选项返回截取后的数字为1.9，而其他选项返回的结果都是2。",
      "images": [],
      "source": "模拟题 3",
      "sourceNo": 30,
      "sub": 0
    },
    {
      "id": "M3-31",
      "type": "single",
      "topic": "SQL · 模拟题",
      "difficulty": 2,
      "stem": "积分表result中有ABCD四列，要求：1）当A列值大于等于B列时，选择A列否则选择B列；2）当C列值大于等于D列时，选择C列否则选择D列用SQL语句实现正确的是（）",
      "options": [
        "select(whenA>=BthenAelseB)MAX_AB,(whenC>=DthenCelseD)MAX_CDfrom result;",
        "select(casewhenA>=B thenA elseB)MAX_AB,(casewhenC>=D thenCelseD )MAX_CD from result;",
        "select(casewhen A>=B then A else B end)MAX_AB,(case when C>=D then C else D end) MAX_CDfrom result;",
        "select(caseA>=BthenA elseBend)MAX_AB,(caseC>=D thenCelseD end)MAX_CD from result;"
      ],
      "answer": [
        2
      ],
      "explanation": "逻辑表达式的法语：casewhen… then… else… end。",
      "images": [],
      "source": "模拟题 3",
      "sourceNo": 31,
      "sub": 0
    },
    {
      "id": "M3-85",
      "type": "multiple",
      "topic": "SQL · 模拟题",
      "difficulty": 3,
      "stem": "在MySQL中char类型和varchar类型的区别，描述正确的是（）？",
      "options": [
        "char为定长字符串类型",
        "char为变长字符串类型",
        "varchar为定长字符串类型",
        "varchar为变长字符串类型"
      ],
      "answer": [
        0,
        3
      ],
      "explanation": "char为定长字符串类型，用来存储固定长度的文本字符；varchar为变长字符串类型，用来存储长度不固定的文本字符。",
      "images": [],
      "source": "模拟题 3",
      "sourceNo": 85,
      "sub": 0
    },
    {
      "id": "M3-86",
      "type": "multiple",
      "topic": "SQL · 模拟题",
      "difficulty": 3,
      "stem": "在SQL中语法规范中，having子句的使用下面描述不正确的是（）？",
      "options": [
        "having子句即可包含聚合函数作用的字段也可包括普通的标量字段",
        "使用having的同时不能使用where子句",
        "having子句和where子句是等同的",
        "having子句后面必须使用聚合函数"
      ],
      "answer": [
        1,
        2,
        3
      ],
      "explanation": "having子句和where子句都是用来指定筛选条件，但区别在于where子句是对分组前的记录进行筛选，而having子句是对分组后的结果再进行筛选，所以having子句可以使用聚合函数作为筛选条件，也可以使用其他普通的标量字段进行筛选，并且使用having的同时也可以使用where子句。",
      "images": [],
      "source": "模拟题 3",
      "sourceNo": 86,
      "sub": 0
    },
    {
      "id": "M3-87",
      "type": "multiple",
      "topic": "SQL · 模拟题",
      "difficulty": 3,
      "stem": "以下属于数据库管理系统功能的是（）？",
      "options": [
        "数据库对象定义",
        "数据库文件读写",
        "数据查询",
        "数据更新"
      ],
      "answer": [
        0,
        2,
        3
      ],
      "explanation": "数据库管理系统（DataBaseM anagementSystem）是用于管理数据库的软件，它对数据库进行统一的管理和控制，其主要功能包括对数据库中各种对象的定义，数据的存储、更新和查询调用等操作。",
      "images": [],
      "source": "模拟题 3",
      "sourceNo": 87,
      "sub": 0
    }
  ]
};