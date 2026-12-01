// 识律解决方案页数据：能力与套件的客户可见投影。
// 真源两个：fd-lex/docs/product-lineup.json（能力/套件 id）与 facet 市场（套件展示名/上架状态）。
// 本文件只放「页面要讲的客户语言」；id 集合必须与 product-lineup.json 对齐（测试/脚本比对）。

export type SolutionCapability = {
  id: string
  name: string
  name_en: string
  desc: string
  desc_en: string
  surface: string
}

export type SolutionSuite = {
  id: string
  name: string
  name_en: string
  /** 面向客户的一句话场景。 */
  scenario: string
  scenario_en: string
  /** 可核交付物（列表）。 */
  deliverables: string[]
  deliverables_en: string[]
  /** 市场套件展示名与 id。 */
  packName: string
  packName_en: string
  packId: string
  /** 市场是否已上架；未上架的套件不在站点展示。 */
  published: boolean
}

export const CAPABILITIES: SolutionCapability[] = [
  {
    id: 'search', name: '法律检索', name_en: 'Legal search',
    desc: '法条、类案、指导案例与五源语料检索，逐结果带出处。',
    desc_en: 'Statutes, similar cases, guiding cases and five-source corpora, each result with provenance.',
    surface: 'fd-legal-search-mcp · 10 个工具',
  },
  {
    id: 'contract', name: '合同智能', name_en: 'Contract intelligence',
    desc: '合同起草与三重评审：条款装配、rubric 打分、版本对比。',
    desc_en: 'Drafting and triple review: clause assembly, rubric scoring, version comparison.',
    surface: 'law-bench · 52 个工具',
  },
  {
    id: 'matter', name: '案件', name_en: 'Matter',
    desc: '一个案子的证据链与成本归集：产物登记、溯源、跨环节引用。',
    desc_en: 'One matter’s evidence chain and cost ledger: artifacts, provenance, cross-step references.',
    surface: 'lex-ops-mcp · 5 个工具 + REST',
  },
  {
    id: 'esign', name: '合同电子签署', name_en: 'E-signature',
    desc: '审查、定稿、签署、出证一条链，定稿哈希锚定。',
    desc_en: 'Review, finalize, sign and attest in one chain, anchored by the final hash.',
    surface: 'fd-lex · esignature（内测）',
  },
  {
    id: 'models', name: '自有法律模型', name_en: 'Legal models',
    desc: '评审 judge_c、起草 drafter_a，随交付对照评测。',
    desc_en: 'Judge_c and drafter_a, delivered with comparative evaluation.',
    surface: '私有化交付',
  },
  {
    id: 'policy', name: '政心政策解读', name_en: 'Policy reference',
    desc: '把政策文件读成作用面、名义方向与带反证的判断信封；政经谱系走参照系实体与关系边。',
    desc_en: 'Reads a policy document into scope, a three-valued direction and a judgment envelope with counter-evidence; genealogy runs on reference entities and edges.',
    surface: 'fd-zhengxin-reference · 7 个工具',
  },
];

/** 交付形态与接入面（真源 segment=delivery），不是可单独报价的能力行。 */
export const DELIVERY: SolutionCapability[] = [
  {
    id: 'access', name: 'API / MCP 接入', name_en: 'API / MCP access',
    desc: '工具面按调用计量，agent 可直接调用。',
    desc_en: 'Metered tool surface that agents can call directly.',
    surface: '统一网关 · 按调用计量',
  },
  {
    id: 'distribution', name: '私有化交付', name_en: 'Private deployment',
    desc: '引用包、语料包、文书包三档，日更周更增量。',
    desc_en: 'Citation, corpus and document packages with daily or weekly increments.',
    surface: '中文/英文交付文档',
  },
]

export const SUITES: SolutionSuite[] = [
  {
    id: 'lex-legal-research', name: '法律检索套件', name_en: 'Legal research suite',
    scenario: '拿到一个问题，先确认现行法条与类案，再写结论。',
    scenario_en: 'Start from a question, confirm current statutes and similar cases, then write the conclusion.',
    deliverables: ['法条效力核查清单', '类案检索报告（带案号与出处）', '概念图解与五源语料引用'],
    deliverables_en: ['Statute validity checklist', 'Similar-case report with case numbers and provenance', 'Concept map and five-source corpus citations'],
    packName: '识律 · 法律检索套件', packName_en: 'Lex · Legal research suite', packId: 'zxuH617BsFnj1QQk81QY-A',
    published: true,
  },
  {
    id: 'lex-contract-review-cn', name: '合同审查套件', name_en: 'Contract review suite',
    scenario: '把一份合同读成风险清单，并给出最小编辑的修改建议。',
    scenario_en: 'Turn a contract into a risk list with minimal-edit revision suggestions.',
    deliverables: ['风险问题清单（分级）', '三列对比表：原条款 / 修订 / 理由与条号', '审查备忘录'],
    deliverables_en: ['Graded risk list', 'Three-column table: original / revision / reason and article', 'Review memorandum'],
    packName: '识律 · 合同审查套件', packName_en: 'Lex · Contract review suite', packId: 'mfaIAXHRVFQJaXPXyiAzKQ',
    published: true,
  },
  {
    id: 'lex-civil-nine-step', name: '民事诉讼套件', name_en: 'Civil litigation suite',
    scenario: '按九步法把民商事案件从诉请拆到争点，并做幻觉检查。',
    scenario_en: 'Break a civil case from claims to issues with the nine-step method, then run a hallucination check.',
    deliverables: ['诉讼请求与请求权基础', '要件事实与抗辩清单', 'S10 幻觉检查（门禁阻断）'],
    deliverables_en: ['Claims and legal basis', 'Elements and defences', 'S10 hallucination check (gate blocks)'],
    packName: '识律 · 民事诉讼套件', packName_en: 'Lex · Civil litigation suite', packId: 'rz-ebXHD5astVGcyqlhmqA',
    published: true,
  },
  {
    id: 'lex-criminal-defense', name: '刑事辩护套件', name_en: 'Criminal defence suite',
    scenario: '从总控流程到认罪认罚、不起诉与庭审发问，逐项论证。',
    scenario_en: 'From the master workflow to plea leniency, non-prosecution and trial questions, argued item by item.',
    deliverables: ['辩护总控流程', '认罪认罚/不起诉论证', '庭审发问提纲'],
    deliverables_en: ['Master defence workflow', 'Plea leniency / non-prosecution argument', 'Trial examination outline'],
    packName: '识律 · 刑事辩护套件', packName_en: 'Lex · Criminal defence suite', packId: 'UzMQPvaZqdmpluQsbY-eng',
    published: true,
  },
  {
    id: 'lex-labor', name: '劳动法套件', name_en: 'Labour law suite',
    scenario: '劳动仲裁全流程，并把补偿/赔偿算成可复核的数字。',
    scenario_en: 'The full labour arbitration flow, with compensation calculated as reviewable numbers.',
    deliverables: ['仲裁流程与请求清单', '劳动补偿/人损双计算器（附公式与基数）', '省年基数出处与待核标注'],
    deliverables_en: ['Arbitration flow and claims', 'Compensation and personal-injury calculators with formula and basis', 'Provincial yearly basis with provenance and open items'],
    packName: '识律 · 劳动法套件', packName_en: 'Lex · Labour law suite', packId: 'ndVkyAg2NfIVXg7oSDAWxw',
    published: true,
  },
  {
    id: 'lex-litigation-docs', name: '诉讼文书套件', name_en: 'Litigation drafting suite',
    scenario: '把案情写成起诉状/答辩状，并整理证据目录与要素式格式。',
    scenario_en: 'Turn facts into a complaint or defence, with an evidence index and element-based format.',
    deliverables: ['起诉状/答辩状草稿', '证据目录与证据卡', '要素式格式转换（保留原文映射）'],
    deliverables_en: ['Complaint/defence draft', 'Evidence index and cards', 'Element-based conversion preserving the source mapping'],
    packName: '识律 · 诉讼文书套件', packName_en: 'Lex · Litigation drafting suite', packId: '3uOELnBMA6WiWSTQxrV93g',
    published: true,
  },
  {
    id: 'lex-zhengxin-policy-impact', name: '政心政策解读套件', name_en: 'Policy reading suite',
    scenario: '把一份政策文件读成作用面、方向三值与可反证的判断，而不是表态。',
    scenario_en: 'Read a policy document into scope, a three-valued direction and a refutable judgment, not a stance.',
    deliverables: ['作用面逐字抽取（发文机关/文号/适用对象/生效时间）', '名义方向三值与逐条依据', '判断信封（我可能错在哪、什么会推翻它）'],
    deliverables_en: ['Verbatim scope extraction', 'Three-valued direction with clause-level grounds', 'Judgment envelope (where it may be wrong, what would overturn it)'],
    packName: '识律 · 政心政策解读套件', packName_en: 'Lex · Policy reading suite', packId: 'ga7V-ooqKKzTRcnZeoqdOw',
    published: true,
  },
  {
    id: 'lex-consumer-rights', name: '消费者权益套件', name_en: 'Consumer rights suite',
    scenario: '买到假货或服务被坑，先确认能主张什么，再按协商→投诉→起诉走。',
    scenario_en: 'When a product or service is a dud, confirm what you can claim, then negotiate, complain, or sue.',
    deliverables: ['权利诊断卡（依据与时效）', '惩罚性赔偿金额（退一赔三/十倍，附公式）', '投诉信或起诉状草稿'],
    deliverables_en: ['Rights diagnosis with basis and limitation', 'Statutory damages (with formula)', 'Complaint or complaint-form draft'],
    packName: '识律 · 消费者权益套件', packName_en: 'Lex · Consumer rights suite', packId: 'aI-V-uX8ZelMQ70gAY0KxQ',
    published: true,
  },
  {
    id: 'lex-fight-response', name: '打架应对套件', name_en: 'Assault response suite',
    scenario: '打架后先弄清治安/刑事后果与程序，再算赔偿、谈和解。',
    scenario_en: 'After a fight, understand the public-security and criminal consequences, then assess damages and settle.',
    deliverables: ['后果与程序卡', '人身损害赔偿测算（缺基数即中止）', '和解协议或谅解书草稿'],
    deliverables_en: ['Consequences and procedure card', 'Injury damages (aborts on missing base)', 'Settlement or forgiveness-letter draft'],
    packName: '识律 · 打架应对套件', packName_en: 'Lex · Assault response suite', packId: 'OU5A5mSAYsEz_pgb6LWs_g',
    published: true,
  },
  {
    id: 'lex-ecommerce', name: '电商消费套件', name_en: 'E-commerce suite',
    scenario: '网购纠纷只讲法律层与投诉路径，不冒充平台内部规则。',
    scenario_en: 'E-commerce disputes handled at the legal level and complaint paths, without pretending to know platform rules.',
    deliverables: ['法律关系诊断', '平台/12315/诉讼路径', '文书草稿'],
    deliverables_en: ['Legal diagnosis', 'Platform / regulator / litigation paths', 'Document draft'],
    packName: '识律 · 电商消费套件', packName_en: 'Lex · E-commerce suite', packId: 'u5-BTvDjiXpR6apQNnmBpQ',
    published: true,
  },
  {
    id: 'lex-hotel', name: '酒店住宿套件', name_en: 'Hotel stay suite',
    scenario: '退订、超售、押金与人身财产损害，按合同与侵权两条腿处理。',
    scenario_en: 'Cancellations, overbooking, deposits and injuries handled through contract and tort.',
    deliverables: ['纠纷诊断与路径', '人身损害测算（按计算器契约）', '投诉/起诉文书草稿'],
    deliverables_en: ['Diagnosis and paths', 'Injury damages per calculator contract', 'Complaint or litigation draft'],
    packName: '识律 · 酒店住宿套件', packName_en: 'Lex · Hotel stay suite', packId: 'm8Vq8f9CsZLtXyXjXhnAHg',
    published: true,
  },
  {
    id: 'lex-marriage-family', name: '婚姻家事套件', name_en: 'Marriage & family suite',
    scenario: '离婚路径、财产、抚养、彩礼与家暴保护令，逐项拆开处理。',
    scenario_en: 'Divorce paths, property, custody, bride price and protective orders, handled item by item.',
    deliverables: ['路径与管辖卡', '财产/抚养分支清单', '协议或起诉状草稿'],
    deliverables_en: ['Path and jurisdiction card', 'Property and custody branch list', 'Agreement or complaint draft'],
    packName: '识律 · 婚姻家事套件', packName_en: 'Lex · Marriage & family suite', packId: 'KoLA1fIQbJ-6pATXyAhWdg',
    published: true,
  },
]

export const MARKET_BASE = 'https://facet.finddatatech.cloud/#/packs'
export const PLATFORM_MARKET = 'https://platform.finddatatech.cloud/agents'
