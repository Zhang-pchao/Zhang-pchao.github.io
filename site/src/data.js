export const profileLinks = [
  {
    label: "Google Scholar",
    href: "https://scholar.google.com/citations?user=ixSzxT8AAAAJ&hl=en",
  },
  { label: "ORCID", href: "https://orcid.org/0000-0002-6556-6588" },
  { label: "GitHub", href: "https://github.com/Zhang-pchao" },
  {
    label: "ResearchGate",
    href: "https://www.researchgate.net/profile/Pengchao-Zhang-3/research",
  },
  { label: "Research archive", href: "https://github.com/Zhang-pchao/research" },
];

export const socialLinks = [
  { label: "X", href: "https://x.com/Pengchao1997" },
  { label: "Zhihu", href: "https://www.zhihu.com/people/zhang-pc-60" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/pengchao-zhang-9a6262261/",
  },
];

export const tutorials = [
  {
    title: "From DFT to DeePKS to DeePMD | DeePKS Basics",
    zhTitle: "DFT → DeePKS → DeePMD：DeePKS 基础",
    href: "https://nb.bohrium.dp.tech/detail/8742877753",
    description: "An introductory notebook on the DeePKS workflow.",
    zhDescription: "介绍 DeePKS 工作流基础概念的入门 notebook。",
  },
  {
    title: "From DFT to DeePKS to DeePMD | DeePKS Tutorials",
    zhTitle: "DFT → DeePKS → DeePMD：DeePKS 实践教程",
    href: "https://nb.bohrium.dp.tech/detail/7144731675",
    description: "Practical notebooks connecting DFT, DeePKS, and DeePMD.",
    zhDescription: "串联 DFT、DeePKS 与 DeePMD 的实践 notebook。",
  },
  {
    title: "OPES (On-the-Fly Probability Enhanced Sampling)",
    zhTitle: "OPES 增强采样",
    href: "https://bohrium.dp.tech/notebooks/9874998164",
    description: "A notebook introduction to OPES enhanced sampling.",
    zhDescription: "介绍 OPES 增强采样方法的 notebook。",
  },
  {
    title: "Voronoi CVs for Enhanced Sampling Autoionization and Tautomerism",
    zhTitle: "用于自解离与互变异构增强采样的 Voronoi CVs",
    href: "https://bohrium.dp.tech/notebooks/83327491785",
    description: "Collective-variable construction for reactive aqueous systems.",
    zhDescription: "面向水相反应体系的集体变量构建示例。",
  },
];

export const codeResources = [
  {
    title: "Paper-specific Voronoi CVs for glycine tautomerism",
    zhTitle: "论文专用实现：甘氨酸互变异构 Voronoi CVs",
    href: "https://github.com/Zhang-pchao/GlycineTautomerism/tree/main/Voronoi_collective_variables",
    paperHref: "https://doi.org/10.1021/acs.jcim.4c00273",
    description:
      "Archived PLUMED source files used for the published solvation and proton-transfer coordinates. Keep these files for reproducing the paper; use the generic implementation for new systems.",
    zhDescription:
      "论文中溶剂化与质子转移坐标所用的 PLUMED 源文件归档。复现原论文时保留这些文件；新体系优先使用通用实现。",
  },
  {
    title: "Paper-specific Voronoi CVs for water self-ions at interfaces",
    zhTitle: "论文专用实现：界面水自解离离子 Voronoi CVs",
    href: "https://github.com/Zhang-pchao/OilWaterInterface/tree/main/Voronoi_CVs",
    paperHref: "https://doi.org/10.1021/acs.langmuir.4c05004",
    description:
      "Archived PLUMED CVs for ion activity, OH⁻/H₃O⁺ separation, identity diagnostics, and slab-location observables used in the interface study.",
    zhDescription:
      "界面研究中用于离子活性、OH⁻/H₃O⁺ 分离、身份诊断和 slab 位置观测量的 PLUMED CV 归档。",
  },
  {
    title: "Paper-specific Voronoi CV for OPES-DPMD nitrogen reduction",
    zhTitle: "论文专用实现：OPES-DPMD 氮还原 Voronoi CV",
    href: "https://github.com/Zhang-pchao/research/tree/main/OPES-DPMD-NRR/Voronoi_collective_variables",
    paperHref: "https://doi.org/10.1039/D5TA09029F",
    description:
      "Archived VoronoiD3 source used with OPES-DPMD for proton-transfer environments around a Ru single-atom nitrogen-reduction catalyst.",
    zhDescription:
      "用于 Ru 单原子催化氮还原 OPES-DPMD 模拟的 VoronoiD3 源码归档，描述质子转移局域环境。",
  },
];

export const reactiveVoronoiGuide = {
  title: "Reactive Soft-Voronoi Collective Variables",
  zhTitle: "Reactive Soft-Voronoi 集体变量",
  summary:
    "Compute proton-transfer CVs in PLUMED with three Actions for coordination, separation, and position. Start with two water molecules, then apply the same definitions to a 58-water autoionization example on CPU or CUDA.",
  zhSummary:
    "用 PLUMED 的三个 Action 描述质子转移中的配位、分离与位置。先用两个水分子跑通，再把相同方法用于 58 水自解离，并选择 CPU 或 CUDA 求值。",
  links: [
    {
      label: "Official PLUMED source",
      zhLabel: "PLUMED 官方源码",
      href: "https://github.com/plumed/plumed2/tree/master",
    },
  ],
  cudaReadmeHref:
    "https://github.com/plumed/plumed2/blob/master/plugins/reactive-voronoi-cuda/README.md",
  loadHref: "https://www.plumed.org/doc-master/user-doc/html/LOAD/",
  principleText:
    "A proton can contribute fractionally to several possible hosts. The resulting coordination defects follow ions as protons transfer between hosts.",
  zhPrincipleText:
    "一个质子可以按权重部分归属于多个候选中心。质子在中心之间转移时，配位缺陷随之变化，从而跟踪离子身份。",
  assignmentTerms: [
    {
      symbol: "i, m, j, dᵢⱼ",
      text: "i and m index CENTERS, and j indexes ASSIGNED. dᵢⱼ is the center–atom distance, evaluated with the minimum image unless NOPBC is set.",
      zhText: "i 和 m 是 CENTERS 中的中心下标，j 是 ASSIGNED 中的原子下标。dᵢⱼ 是两者的距离，默认取最小镜像，NOPBC 时取直接距离。",
    },
    {
      symbol: "κ, wᵢⱼ",
      text: "κ is KAPPA in inverse length. wᵢⱼ is the fraction of atom j assigned to center i. For each j the weights sum to 1 over all centers, or over the retained centers with NLIST.",
      zhText: "κ 对应 KAPPA，单位是长度的倒数。wᵢⱼ 是原子 j 分给中心 i 的份额。对每个 j，所有中心上的权重和为 1；启用 NLIST 时在保留的中心上归一化。",
    },
    {
      symbol: "nᵢ, νᵢ, qᵢ",
      text: "nᵢ is the total occupancy of center i, and νᵢ is its REFERENCE. The dimensionless difference qᵢ measures excess or missing occupancy. With REFERENCE=2, a water O has qᵢ near 0, +1, or −1 for neutral water, localized H₃O⁺, or localized OH⁻, respectively.",
      zhText: "nᵢ 是中心 i 收到的总占据数，νᵢ 是它的 REFERENCE，两者之差 qᵢ 是无量纲的配位缺陷，表示多出的或缺少的配位占据。对 REFERENCE=2 的水氧，中性水、局域 H₃O⁺ 和局域 OH⁻ 的 qᵢ 分别接近 0、+1 和 −1。",
    },
  ],
  installText:
    "The examples use the official PLUMED 2.11 development build (master). The Actions are included in the colvar module. Enable the opes module if you plan to run the optional bias examples.",
  zhInstallText:
    "示例使用官方 PLUMED 2.11 开发版（master）。三个 Action 属于 colvar 模块。如需运行后文可选的偏置示例，请启用 opes 模块。",
  runtimeInstall: `git clone --branch master --single-branch https://github.com/plumed/plumed2.git
cd plumed2
prefix="$HOME/.local/plumed-2.11-voronoi"
./configure --prefix="$prefix" --enable-modules=+opes
make -j4
make install
export PATH="$prefix/bin:$PATH"`,
  cudaInstallText:
    "For CUDA on Linux, build the plugin with the NVIDIA CUDA toolkit against the PLUMED installation you will run. Select the target architecture, for example sm_86 for RTX 3090 or sm_80 for A100. Add the printed LOAD line to plumed.dat before the Voronoi Actions.",
  zhCudaInstallText:
    "Linux 上使用 CUDA 时，用 NVIDIA CUDA Toolkit 为实际运行的 PLUMED 构建插件。按 GPU 选择架构，例如 RTX 3090 用 sm_86、A100 用 sm_80。将末尾输出的 LOAD 指令放到 plumed.dat 的 Voronoi Action 之前。",
  cudaInstall: `make -C plugins/reactive-voronoi-cuda PLUMED="$prefix/bin/plumed" CUDA_ARCH=sm_86
install -m 755 plugins/reactive-voronoi-cuda/libReactiveVoronoiCuda.so "$prefix/lib/"
printf 'LOAD FILE=%s\\n' "$prefix/lib/libReactiveVoronoiCuda.so"`,
  driverTest: `plumed driver --plumed plumed.dat --ixyz two-water.xyz \\
  --length-units A --box 12.028,12.028,12.028`,
  installCaution:
    "Use the same PLUMED build for driver and the MD engine. If the engine loads PLUMED at runtime, point PLUMED_KERNEL to that installation's libplumedKernel.so.",
  zhInstallCaution:
    "driver 和 MD 引擎使用同一套 PLUMED。若引擎在运行时加载 PLUMED，将 PLUMED_KERNEL 指向该安装的 libplumedKernel.so。",
  actions: [
    {
      name: "VORONOI_COORDINATION",
      manualHref: "https://www.plumed.org/doc-master/user-doc/html/VORONOI_COORDINATION/",
      equation: "coordination",
      terms: [
        {
          symbol: "Qₚ, p",
          text: "Qₚ is the returned CV. POWER sets p to 1 for a signed sum or 2 for a sum of squared defects. The water example uses POWER=2 for sa so the two opposite defects both contribute.",
          zhText: "Qₚ 是返回的 CV。POWER 将 p 设为 1 时对缺陷求有符号和，设为 2 时对缺陷平方求和。水案例的 sa 用 POWER=2，使正负缺陷都产生贡献。",
        },
        {
          symbol: "S, aᵢ",
          text: "S includes the centers in SELECT (all by default) that pass SIGN. aᵢ is the weight from COEFFICIENTS, which defaults to 1.",
          zhText: "S 包含 SELECT 选中且通过 SIGN 筛选的中心。SELECT 默认选所有中心。aᵢ 是 COEFFICIENTS 给定的权重，默认为 1。",
        },
      ],
      purpose: "How much reactive coordination-defect activity is present?",
      zhPurpose: "体系中存在多少反应性配位缺陷？",
      description:
        "Use this CV to follow protonation or detect the appearance of an ion pair.",
      zhDescription:
        "用这个 CV 跟踪质子化，或判断是否出现离子对。",
    },
    {
      name: "VORONOI_DISTANCE",
      manualHref: "https://www.plumed.org/doc-master/user-doc/html/VORONOI_DISTANCE/",
      equation: "distance",
      terms: [
        {
          symbol: "𝒫",
          text: "The pairs in the sum. With GROUP1 alone, count each distinct pair in the group once. With GROUP2, pair one center from each of the two disjoint groups.",
          zhText: "求和用的中心配对。只写 GROUP1 时，组内每对不同中心只计一次；同时写 GROUP2 时，两组不能重叠，配对的两个中心各来自一组。",
        },
        {
          symbol: "D, dᵢₖ, qᵢqₖ",
          text: "D has units of length. dᵢₖ is the distance between centers i and k, using the same periodic convention as dᵢⱼ. qᵢqₖ weights that pair. Opposite defects give a positive contribution because of the minus sign. For one localized +1/−1 pair, D approaches the ion separation.",
          zhText: "D 的单位是长度。dᵢₖ 是中心 i 与 k 的距离，周期边界处理与 dᵢⱼ 相同。qᵢqₖ 是这对中心的权重。式首的负号让正负缺陷对产生正贡献。只有一对充分局域的 +1/−1 缺陷时，D 接近离子间距。",
        },
      ],
      purpose: "How far apart are correlated coordination defects?",
      zhPurpose: "相关配位缺陷彼此分离多远？",
      description:
        "Weight inter-center distances by the corresponding defects. The value tends to zero when the defects disappear.",
      zhDescription:
        "用配位缺陷对中心间距离加权。缺陷消失时，坐标趋近零。",
    },
    {
      name: "VORONOI_POSITION",
      manualHref: "https://www.plumed.org/doc-master/user-doc/html/VORONOI_POSITION/",
      equation: "position",
      terms: [
        {
          symbol: "S, g(qᵢ)",
          text: "S is SELECT (all centers by default). g(qᵢ) is qᵢ² if the defect passes SIGN and zero otherwise.",
          zhText: "S 由 SELECT 指定，默认包含全部中心。缺陷通过 SIGN 筛选时，g(qᵢ)=qᵢ²；否则权重为零。",
        },
        {
          symbol: "uᵢ, f(uᵢ)",
          text: "uᵢ is the signed displacement from the fixed ORIGIN plane along AXIS. Apply the minimum image to the displacement vector before taking its axis component, or use the direct difference with NOPBC. f(uᵢ) is uᵢ by default and |uᵢ| with ABSOLUTE.",
          zhText: "uᵢ 是从 ORIGIN 所定的固定平面沿 AXIS 到中心 i 的有符号位移。先对位移向量取最小镜像，再取轴向分量；NOPBC 时用直接坐标差。f(uᵢ) 默认为 uᵢ，使用 ABSOLUTE 时取 |uᵢ|。",
        },
        {
          symbol: "P",
          text: "P is the weighted position sum shown here. NORMALIZE divides it by the sum of g(qᵢ) to give a mean position. The calculation stops if that sum is at or below TOLERANCE.",
          zhText: "P 是式中的加权位置和。NORMALIZE 将 P 除以 g(qᵢ) 的总和，得到加权平均位置。总权重小于或等于 TOLERANCE 时停止计算。",
        },
      ],
      purpose: "Where is a selected defect in a declared Cartesian frame?",
      zhPurpose: "指定缺陷在明确的笛卡尔参考系中位于何处？",
      description:
        "Project the selected defects along a Cartesian axis relative to a fixed origin, for example a slab midplane.",
      zhDescription:
        "沿笛卡尔轴求所选缺陷相对于固定原点的位置，例如离子在界面法向上相对于液膜中面的位置。",
    },
  ],
  keywords: [
    {
      keyword: "CENTERS · ASSIGNED",
      actions: "All",
      zhActions: "全部",
      description: "Disjoint atom lists. In water, use O as centers and transferable H as assigned atoms.",
      zhDescription: "两组原子不得重叠。对水，通常用 O 作中心、可转移的 H 作待归属原子。",
    },
    {
      keyword: "REFERENCE",
      actions: "All",
      zhActions: "全部",
      description: "Baseline occupancy of the atoms in ASSIGNED. One value applies to every center. For mixed sites, give one value per center in CENTERS order.",
      zhDescription: "各中心在参考态下占据的 ASSIGNED 原子数。单个值适用于全部中心；混合位点按 CENTERS 顺序逐一指定。",
    },
    {
      keyword: "KAPPA",
      actions: "All",
      zhActions: "全部",
      description: "Positive inverse length. Larger values favor the nearest center. Smaller values give smoother weights through proton transfer. Test state resolution and force smoothness before biasing.",
      zhDescription: "正值，单位为长度的倒数。越大越接近最近中心归属，越小则质子转移时的权重变化越平滑。偏置前应验证状态分辨率和力的平滑性。",
    },
    {
      keyword: "LOAD FILE",
      actions: "Input directive",
      zhActions: "独立指令",
      description: "Load the CUDA plugin once before the Voronoi Actions. Omit for CPU-only inputs. If a supplied path is invalid, PLUMED stops at LOAD.",
      zhDescription: "在 Voronoi Action 之前加载一次 CUDA 插件。只用 CPU 时可省略。若指定的路径无效，PLUMED 会在 LOAD 处停止。",
    },
    {
      keyword: "BACKEND",
      actions: "All",
      zhActions: "全部",
      description: "CPU is the default. CUDA requires the plugin, one MPI rank, and an axis-aligned orthorhombic box or NOPBC. CUDA reports an error if unavailable. AUTO uses CUDA when supported and otherwise logs a CPU fallback.",
      zhDescription: "默认 CPU。CUDA 需要已加载的插件、单 MPI rank，以及坐标轴对齐的正交周期盒或 NOPBC。CUDA 不可用时显式请求会报错，AUTO 会回退到 CPU 并记录原因。",
    },
    {
      keyword: "NO_SHARE",
      actions: "All",
      zhActions: "全部",
      description: "Disable sharing between compatible Actions. Use with BACKEND=CPU on each Action for independent CPU benchmarking.",
      zhDescription: "关闭兼容 Action 之间的计算共享。如需测量独立 CPU 基准，在每条参与对比的 Action 上与 BACKEND=CPU 搭配。",
    },
    {
      keyword: "NLIST · NL_CUTOFF",
      actions: "All",
      zhActions: "全部",
      description: "Truncate center–assigned pairs on CPU or CUDA and renormalize over retained centers. Set a positive NL_CUTOFF in PLUMED length units and keep at least one center per assigned atom. Without NLIST, use all pairs.",
      zhDescription: "在 CPU 或 CUDA 上按距离截断中心与待归属原子配对，再对保留的中心归一化。NL_CUTOFF 是以 PLUMED 长度单位给出的正值，每个待归属原子至少须保留一个中心。不写 NLIST 时使用全配对。",
    },
    {
      keyword: "NL_STRIDE · NL_SKIN",
      actions: "All",
      zhActions: "全部",
      description: "With NLIST, set NL_STRIDE to a positive rebuild interval in steps. Above one, NL_SKIN adds a buffer in the same length units as the cutoff; motion exceeding half the skin or a box change triggers an early rebuild. CVs and forces use NL_CUTOFF. In replica exchange, the list must be rebuilt at exchange steps.",
      zhDescription: "启用 NLIST 时必须指定 NL_STRIDE，以正整数给出重建步数间隔。间隔大于 1 时可用正的 NL_SKIN 扩大候选半径，长度单位与截断相同；位移超过一半缓冲厚度或周期盒变化时提前重建。计算 CV 和力时仍用 NL_CUTOFF 截断。副本交换时，交换步须重建邻表。",
    },
    {
      keyword: "SELECT · COEFFICIENTS · POWER",
      actions: "COORDINATION",
      zhActions: "COORDINATION",
      description: "SELECT chooses centers. Supply one coefficient or a value per selected center in order. POWER=1 sums signed defects and POWER=2 sums squared defects.",
      zhDescription: "用 SELECT 选择中心。系数可用单个值，也可按所选中心顺序逐一指定。POWER=1 对缺陷求有符号和，POWER=2 对缺陷平方求和。",
    },
    {
      keyword: "GROUP1 · GROUP2",
      actions: "DISTANCE",
      zhActions: "DISTANCE",
      description: "GROUP1 alone sums unique pairs within one group. Add a disjoint GROUP2 to sum cross-group pairs. NLIST only affects assignment pairs.",
      zhDescription: "只写 GROUP1 时对组内各配对求和；加入与其不重叠的 GROUP2 时计算跨组配对。NLIST 只影响原子归属配对。",
    },
    {
      keyword: "SIGN",
      actions: "COORDINATION · POSITION",
      zhActions: "COORDINATION · POSITION",
      description: "Use ALL, POSITIVE, or NEGATIVE to select defects by sign.",
      zhDescription: "用 ALL、POSITIVE 或 NEGATIVE 选择全部、正或负配位缺陷。",
    },
    {
      keyword: "SELECT · AXIS · ORIGIN",
      actions: "POSITION",
      zhActions: "POSITION",
      description: "Choose defect hosts, a Cartesian axis (X, Y, or Z), and a fixed origin in PLUMED length units.",
      zhDescription: "选择缺陷载体、笛卡尔轴（X、Y 或 Z）和固定原点。原点使用 PLUMED 长度单位。",
    },
    {
      keyword: "ABSOLUTE · NORMALIZE · TOLERANCE",
      actions: "POSITION",
      zhActions: "POSITION",
      description: "ABSOLUTE folds both sides of the origin. NORMALIZE divides by the total selected weight and stops when it is at or below TOLERANCE.",
      zhDescription: "ABSOLUTE 将原点两侧折叠。NORMALIZE 除以所选缺陷的总权重，权重小于或等于 TOLERANCE 时停止计算。",
    },
    {
      keyword: "NOPBC · SERIAL",
      actions: "All",
      zhActions: "全部",
      description: "NOPBC uses direct coordinate differences. Use consistent unwrapped coordinates. SERIAL repeats the work on each MPI rank for debugging.",
      zhDescription: "NOPBC 使用直接坐标差，输入应保持一致的展开镜像。SERIAL 用于调试，会在各 MPI rank 重复计算。",
    },
  ],
  minimalStructure: {
    filename: "two-water.xyz",
    href: "/assets/reactive-voronoi/examples/two-water.xyz",
  },
  minimalExample: `UNITS LENGTH=A
WaterO: GROUP ATOMS=1,4
WaterH: GROUP ATOMS=2,3,5,6

sa: VORONOI_COORDINATION CENTERS=WaterO ASSIGNED=WaterH KAPPA=5 REFERENCE=2 POWER=2
st: VORONOI_DISTANCE CENTERS=WaterO ASSIGNED=WaterH KAPPA=5 REFERENCE=2 GROUP1=WaterO

PRINT ARG=sa,st FILE=COLVAR STRIDE=1
DUMPDERIVATIVES ARG=sa,st FILE=DERIVATIVES STRIDE=1`,
  exampleText:
    "Download the two-water XYZ and save the input below as plumed.dat. The O atoms are 1 and 4, and both have REFERENCE=2.",
  zhExampleText:
    "下载两水 XYZ，将下方输入保存为 plumed.dat。两个 O 的编号为 1 和 4，参考占据数均为 2。",
  driverResult:
    "The box lengths and XYZ coordinates are in Å. This neutral frame gives sa and st close to zero in COLVAR. DERIVATIVES records the CV derivatives.",
  zhDriverResult:
    "盒长和 XYZ 坐标均以 Å 为单位。这个中性构型的 sa、st 在 COLVAR 中均接近零，DERIVATIVES 保存 CV 导数。",
  cases: [
    {
      id: "water-autoionization",
      title: "58 waters: detect ion formation and separation",
      zhTitle: "58 水自解离：离子生成与分离",
      setup:
        "Use the 58 O atoms as CENTERS and the 116 H atoms as ASSIGNED. REFERENCE=2 applies to each O. The group ranges assume O–H–H ordering. Adjust them to match your topology.",
      zhSetup:
        "用 58 个 O 作 CENTERS，116 个 H 作 ASSIGNED，每个 O 的 REFERENCE=2。下方编号以拓扑中的 O–H–H 顺序为例，请按实际原子顺序调整。",
      code: `UNITS LENGTH=A

WaterO: GROUP ATOMS=1-172:3
WaterH: GROUP ATOMS=2-173:3,3-174:3

sa: VORONOI_COORDINATION ...
  CENTERS=WaterO ASSIGNED=WaterH
  KAPPA=5 REFERENCE=2 POWER=2
...
st: VORONOI_DISTANCE ...
  CENTERS=WaterO ASSIGNED=WaterH
  KAPPA=8 REFERENCE=2 GROUP1=WaterO
...

PRINT ARG=sa,st FILE=COLVAR STRIDE=1`,
      execution: {
        title: "Run the same water CVs on CPU or GPU",
        zhTitle: "在 CPU 或 GPU 上运行同一组水自解离 CV",
        text:
          "For CUDA or AUTO on a GPU, load the plugin once after UNITS and before the CVs. Use the path printed during installation or put the plugin in the run directory as shown here.",
        zhText:
          "用 CUDA 或 AUTO 在 GPU 上运行时，在 UNITS 之后、CV 之前加载一次插件。可用安装步骤输出的路径，也可像下例一样把插件放在运行目录。",
        load: "LOAD FILE=./libReactiveVoronoiCuda.so",
        optionsText:
          "Add one line from the following block to both sa and st before their closing ellipses. Check the selected backend in the PLUMED log.",
        zhOptionsText:
          "从下面选一行，分别加在 sa 和 st 的结束省略号之前。通过 PLUMED 日志确认实际使用的后端。",
        options: `# Full assignments
BACKEND=CPU
BACKEND=CPU NO_SHARE
BACKEND=CUDA
BACKEND=AUTO

# Buffered assignments (distances in Å)
BACKEND=CPU  NLIST NL_CUTOFF=6.0 NL_STRIDE=10 NL_SKIN=0.6
BACKEND=CUDA NLIST NL_CUTOFF=6.0 NL_STRIDE=10 NL_SKIN=0.6
BACKEND=AUTO NLIST NL_CUTOFF=6.0 NL_STRIDE=10 NL_SKIN=0.6`,
        validation:
          "For NLIST, start with a trial cutoff such as 6.0 Å. Use NL_STRIDE=1 and omit NL_SKIN while comparing CVs and forces with the CPU all-pair input on neutral, transferring, and ionized frames. Then test the buffered settings on consecutive frames.",
        zhValidation:
          "验证 NLIST 时，可先试 6.0 Å。设 NL_STRIDE=1，省略 NL_SKIN，在中性、质子转移和离子态构型上对照 CPU 全配对的 CV 和力。截断通过验证后，再用连续帧测试带缓冲的设置。",
      },
      biasCode: `# Add after validating the CVs and derivatives
st_log: CUSTOM ARG=st ...
  FUNC=select(step(x-1),x-1+log(1.03),log(x+0.03))
  PERIODIC=NO
...
opes: OPES_METAD ARG=st_log,sa TEMP=300 PACE=500 BARRIER=75`,
      biasText:
        "The logarithmic branch expands the narrow neutral basin. Recheck the transformation and bias settings if you change the water model, temperature, or box size.",
      zhBiasText:
        "对数分支展开狭窄的中性盆地。更换水模型、温度或盒子尺寸时，应重新核验这一变换及偏置参数。",
      interpretation: [
        {
          text: "In neutral water, sa and st approach zero. For one ideally localized H₃O⁺/OH⁻ pair, sa approaches 2. In the published smooth sa with KAPPA=5, the ionized basin is around 1.3.",
          zhText: "中性水的 sa 和 st 接近零。理想局域的一对 H₃O⁺/OH⁻ 使 sa 接近 2。采用论文中 KAPPA=5 的平滑定义时，离子态盆地约在 1.3。",
        },
        {
          text: "For a localized pair, st approaches the ion separation. During formation or recombination, it also depends on the defect weights.",
          zhText: "离子对充分局域时，st 接近离子间距。生成或复合时，st 还取决于缺陷权重。",
        },
      ],
      figure: "/assets/reactive-voronoi/water-autoionization-cv-trajectory.png",
      figureAlt: "Unsmoothed water self-ion activity and ion-pair separation over a 40 ps autoionization trajectory window.",
      zhFigureAlt: "水自解离离子活性与离子对分离在 40 ps 自解离轨迹窗口内的未平滑演化。",
      figureCaption:
        "A 40 ps window from the published 58-water trajectory. The joint rise near 21 ps shows ion-pair formation followed by separation.",
      zhFigureCaption:
        "论文 58 水增强采样轨迹中的 40 ps 片段。约 21 ps 处两个 CV 升高，反映离子对生成与分离。",
      links: [
        {
          label: "Paper",
          zhLabel: "论文",
          href: "https://doi.org/10.1021/acs.langmuir.4c05004",
        },
      ],
    },
    {
      id: "glycine",
      title: "Solvated glycine: resolve protonation states",
      zhTitle: "溶剂化甘氨酸：区分质子化状态",
      setup:
        "Use water O, glycine N, and both carboxyl O atoms as CENTERS. Include transferable H in ASSIGNED. The downloadable zwitterion with two waters provides a small atom-selection test.",
      zhSetup:
        "将水 O、甘氨酸 N 和两个羧基 O 选为 CENTERS，可转移的 H 选为 ASSIGNED。可下载两性离子与两个水的结构来核对原子选择。",
      referenceText:
        "Use the neutral form as the REFERENCE. The two equivalent carboxyl O labels share one reference proton. The five reference values sum to the seven transferable H atoms.",
      zhReferenceText:
        "以中性型为参考态。两个等价羧基 O 标签共享一个参考质子。五个参考值之和为 7，对应七个可转移的 H。",
      referenceRows: [
        {
          centers: "1, 4",
          site: "Water O",
          zhSite: "水 O",
          value: "2, 2",
          reason: "Two transferable H per neutral water O.",
          zhReason: "每个中性水 O 对应两个可转移 H。",
        },
        {
          centers: "7",
          site: "Glycine N",
          zhSite: "甘氨酸 N",
          value: "2",
          reason: "Neutral [N] reference: two N–H; the [Z] fixture has three, so the N-site defect is approximately +1.",
          zhReason: "中性型 [N] 参考态有两个 N–H；[Z] 示例中有三个，所以 N 位点缺陷约为 +1。",
        },
        {
          centers: "15, 16",
          site: "Equivalent carboxyl O pair",
          zhSite: "等价羧基 O 对",
          value: "0.5, 0.5",
          reason: "Neutral [N] reference: one O–H shared over two labels; [Z] has none, so each O-site defect is approximately −0.5.",
          zhReason: "中性型 [N] 参考态的一个 O–H 在两个标签间共享；[Z] 中无 O–H，所以每个 O 位点缺陷约为 −0.5。",
        },
      ],
      structure: {
        filename: "glycine-two-water.xyz",
        href: "/assets/reactive-voronoi/examples/glycine-two-water.xyz",
      },
      code: `UNITS LENGTH=A

# Atom order matches glycine-two-water.xyz
WaterO: GROUP ATOMS=1,4
WaterH: GROUP ATOMS=2,3,5,6
GlyN: GROUP ATOMS=7
GlyO1: GROUP ATOMS=15
GlyO2: GROUP ATOMS=16
GlyH: GROUP ATOMS=8,9,10
AllH: GROUP ATOMS=WaterH,GlyH
Centers: GROUP ATOMS=WaterO,GlyN,GlyO1,GlyO2

sp: VORONOI_COORDINATION ...
  CENTERS=Centers ASSIGNED=AllH KAPPA=5
  REFERENCE=2,2,2,0.5,0.5 POWER=1
  COEFFICIENTS=1,1,2,2,2
...

sd_water: VORONOI_DISTANCE ...
  CENTERS=Centers ASSIGNED=AllH KAPPA=5
  REFERENCE=2,2,2,0.5,0.5
  GROUP1=WaterO GROUP2=GlyN,GlyO1,GlyO2
...
sd_internal: VORONOI_DISTANCE ...
  CENTERS=Centers ASSIGNED=AllH KAPPA=5
  REFERENCE=2,2,2,0.5,0.5
  GROUP1=GlyN GROUP2=GlyO1,GlyO2
...
sd: COMBINE ARG=sd_water,sd_internal COEFFICIENTS=1,1 PERIODIC=NO

PRINT ARG=sp,sd_water,sd_internal,sd FILE=COLVAR STRIDE=1`,
      biasCode: `# Add only after unbiased and derivative checks
opes: OPES_METAD ARG=sp,sd TEMP=300 PACE=500 BARRIER=35`,
      biasText:
        "The published production workflow biased sₚ and s_d together. TEMP, PACE, BARRIER, kernel settings, walls, and restart controls are paper-specific simulation choices rather than defaults of the CV.",
      zhBiasText:
        "论文生产模拟同时偏置 sₚ 与 s_d。TEMP、PACE、BARRIER、核宽度、限制势和重启设置属于该论文体系的模拟选择，并不是这些 CV 的默认参数。",
      interpretation: [
        {
          text: "A full-pair PLUMED driver check of the downloadable [Z] fixture gives sp=0.0073, sd_water=0.0354 Å, sd_internal=2.9789 Å, and sd=3.0143 Å, consistent with the expected zwitterionic basin.",
          zhText: "对可下载 [Z] 构型进行全配对 PLUMED driver 检验，得到 sp=0.0073、sd_water=0.0354 Å、sd_internal=2.9789 Å 和 sd=3.0143 Å，与两性离子态相符。",
        },
        {
          text: "sₚ ≈ 0 contains [N] and [Z]; s_d separates them, with [N] near 0 Å and [Z] near 3 Å.",
          zhText: "sₚ ≈ 0 同时包含 [N] 与 [Z]；s_d 将两者分开，[N] 接近 0 Å，[Z] 接近 3 Å。",
        },
        {
          text: "sₚ ≈ −1 identifies anionic glycine with a compensating H₃O⁺; sₚ ≈ +1 identifies cationic glycine with a compensating OH⁻.",
          zhText: "sₚ ≈ −1 对应阴离子甘氨酸与补偿 H₃O⁺；sₚ ≈ +1 对应阳离子甘氨酸与补偿 OH⁻。",
        },
        {
          text: "An intramolecular [N]→[Z] path changes mainly along s_d near sₚ = 0. Water-mediated paths visit the negative or positive sₚ branches before returning to [Z].",
          zhText: "分子内 [N]→[Z] 路径主要在 sₚ = 0 附近沿 s_d 变化；水介导路径则先进入 sₚ 的负支或正支，再回到 [Z]。",
        },
      ],
      figure: "/assets/reactive-voronoi/glycine-cv-trajectory.png",
      figureAlt: "Unsmoothed glycine protonation and defect-separation collective variables over an 80 ps trajectory window.",
      zhFigureAlt: "甘氨酸质子化与缺陷分离集体变量在 80 ps 轨迹窗口内的未平滑演化。",
      figureCaption:
        "An 80 ps window from the published enhanced-sampling trajectory, showing changes in protonation and defect separation.",
      zhFigureCaption:
        "论文增强采样轨迹中的 80 ps 片段，展示质子化与缺陷分离的变化。",
      links: [
        {
          label: "Paper",
          zhLabel: "论文",
          href: "https://doi.org/10.1021/acs.jcim.4c00273",
        },
      ],
    },
    {
      id: "interface-position",
      title: "Water interface: track ion position",
      zhTitle: "水界面：跟踪离子位置",
      setup:
        "For a slab normal to z, choose ORIGIN at the equilibrated slab midplane. The example's 53 Å origin is specific to the published cell. ABSOLUTE folds equivalent slab sides.",
      zhSetup:
        "液膜法向为 z 时，用平衡构型的液膜中面设置 ORIGIN。示例的 53 Å 对应论文晶胞。两侧等价时可用 ABSOLUTE 折叠。",
      code: `UNITS LENGTH=A

WaterO: GROUP ATOMS=1-766:3
WaterH: GROUP ATOMS=2-767:3,3-768:3

sa: VORONOI_COORDINATION ...
  CENTERS=WaterO ASSIGNED=WaterH
  KAPPA=5 REFERENCE=2 POWER=2
...
oh_z: VORONOI_POSITION ...
  CENTERS=WaterO ASSIGNED=WaterH KAPPA=5 REFERENCE=2
  AXIS=Z ORIGIN=53 SIGN=NEGATIVE ABSOLUTE
...
h3o_z: VORONOI_POSITION ...
  CENTERS=WaterO ASSIGNED=WaterH KAPPA=5 REFERENCE=2
  AXIS=Z ORIGIN=53 SIGN=POSITIVE ABSOLUTE
...

PRINT ARG=sa,oh_z,h3o_z FILE=COLVAR STRIDE=1`,
      biasCode: `# Add only after the ionized region and derivatives are validated
opes: OPES_METAD ARG=oh_z,h3o_z TEMP=300 PACE=500 BARRIER=75`,
      biasText:
        "Use the smoother KAPPA=5 input for this bias example. You can evaluate KAPPA=100 separately for sharper structural diagnostics. Use the unnormalized form if the selected ion can disappear.",
      zhBiasText:
        "此例用较平滑的 KAPPA=5 施加偏置。结构判读时可另算 KAPPA=100，以获得更锐利的归属。所选离子可能消失时，使用未归一化形式。",
      interpretation: [
        {
          text: "With one localized ion of the selected sign, each output approximates its absolute distance from the fixed midplane. In a neutral frame it goes to zero because the defect weight disappears.",
          zhText: "当选定符号的离子充分局域时，输出近似为它到固定中面的绝对距离；中性态中缺陷权重消失，输出随之趋近零。",
        },
        {
          text: "A drop toward zero can mean reduced defect localization rather than instantaneous motion to the midplane. Read the position together with sₐ or the sign-resolved coordination activity.",
          zhText: "位置坐标降到零附近，可能表示缺陷局域性减弱，而不一定是离子瞬间移动到中面；必须结合 sₐ 或分正负号的配位缺陷活性判读。",
        },
        {
          text: "ABSOLUTE combines the two slab sides. Omit it only when the signed side is physically meaningful and the image convention remains continuous; VORONOI_POSITION does not locate a drifting interface automatically.",
          zhText: "ABSOLUTE 将 slab 两侧合并。只有当正负侧具有明确物理含义且周期成像连续时才应去掉它；VORONOI_POSITION 不会自动追踪漂移界面。",
        },
      ],
      figure: "/assets/reactive-voronoi/interface-position-cv-trajectory.png",
      figureAlt: "Unsmoothed negative- and positive-defect position coordinates over an 80 ps interfacial trajectory window.",
      zhFigureAlt: "界面轨迹 80 ps 窗口内负缺陷与正缺陷位置坐标的未平滑演化。",
      figureCaption:
        "An 80 ps window from the published 256-water slab trajectory. Read drops in the position CV together with the defect activity.",
      zhFigureCaption:
        "论文 256 水液膜轨迹中的 80 ps 片段。位置 CV 下降时，结合缺陷活性判读。",
      links: [
        {
          label: "Paper",
          zhLabel: "论文",
          href: "https://doi.org/10.1021/acs.langmuir.4c05004",
        },
      ],
    },
  ],
  validation: [
    {
      text: "Check atom selections and REFERENCE order on a labeled structure. For a zero-total-defect baseline, the reference occupancies should sum to the number of assigned atoms.",
      zhText: "用带编号的构型核对原子选择和 REFERENCE 顺序。若基准态的总缺陷为零，参考占据数之和应等于待归属原子数。",
    },
    {
      text: "Inspect neutral, transferring, and product frames with the full-pair input. Use DUMPDERIVATIVES and compare coordinate and box derivatives with finite differences away from branch cuts and cusps.",
      zhText: "用全配对输入检查中性、质子转移和产物构型。用 DUMPDERIVATIVES 输出导数，并在避开分支切面和尖点的位置对照坐标及盒子有限差分。",
    },
    {
      text: "Compare CPU and CUDA at the same cutoff and list settings. Check the PLUMED log and run a short MD test with the intended bias before production.",
      zhText: "用相同的截断和邻表设置对比 CPU 与 CUDA。生产前核对 PLUMED 日志，并使用计划采用的偏置做短程 MD 测试。",
    },
  ],
  performanceText:
    "CPU shares compatible assignments. CUDA accelerates the assignment and its derivatives, while the scalar reductions and OPES run on the host. Neighbor lists reduce assignment pairs, while the distance CV still sums its configured center–center pairs. Measure the full MD step on your system.",
  zhPerformanceText:
    "CPU 共享兼容的归属计算，CUDA 加速归属及其导数。标量归约和 OPES 在主机上执行。邻表减少归属配对，距离 CV 仍对所选中心间的配对求和。实际加速应在目标体系上按完整 MD 步测量。",
  performanceBenchmark: {
    title: "Full-assignment DPMD timings",
    zhTitle: "全配对 DPMD 整步计时",
    text:
      "Earlier candidate build, one V100, one MPI rank, and one host evaluation thread. Each number is the median of two 1,000-step timings. All backends use the same GPU potential and restart per system.",
    zhText:
      "早期候选版实测，使用单张 V100、单 MPI rank 和一个主机求值线程。每个值取两次 1,000 步计时的中位数。同一体系的各后端使用相同的 GPU 势能和重启状态。",
    columns: [
      { key: "system", label: "System", zhLabel: "体系" },
      { key: "independent", label: "Independent CPU (ms/step)", zhLabel: "独立 CPU（ms/步）" },
      { key: "shared", label: "Shared CPU (ms/step)", zhLabel: "共享 CPU（ms/步）" },
      { key: "cuda", label: "CUDA CV (ms/step)", zhLabel: "CUDA CV（ms/步）" },
      { key: "sharedSpeedup", label: "Shared vs. independent", zhLabel: "共享 CPU 相对独立 CPU" },
      { key: "cudaSpeedup", label: "CUDA vs. shared", zhLabel: "CUDA 相对共享 CPU" },
    ],
    rows: [
      { system: "58 waters", zhSystem: "58 水", independent: "1.784", shared: "1.659", cuda: "1.215", sharedSpeedup: "1.08×", cudaSpeedup: "1.37×" },
      { system: "464 waters", zhSystem: "464 水", independent: "52.021", shared: "45.497", cuda: "3.754", sharedSpeedup: "1.14×", cudaSpeedup: "12.12×" },
      { system: "1044 waters", zhSystem: "1044 水", independent: "261.496", shared: "229.712", cuda: "12.614", sharedSpeedup: "1.14×", cudaSpeedup: "18.21×" },
      { system: "2088 waters", zhSystem: "2088 水", independent: "1311.350", shared: "1187.994", cuda: "44.381", sharedSpeedup: "1.10×", cudaSpeedup: "26.77×" },
      { system: "Glycine + 54 waters", zhSystem: "甘氨酸 + 54 水", independent: "2.358", shared: "1.750", cuda: "1.503", sharedSpeedup: "1.35×", cudaSpeedup: "1.16×" },
      { system: "Glycine + 554 waters", zhSystem: "甘氨酸 + 554 水", independent: "80.299", shared: "35.908", cuda: "2.163", sharedSpeedup: "2.24×", cudaSpeedup: "16.60×" },
      { system: "Glycine + 1000 waters", zhSystem: "甘氨酸 + 1000 水", independent: "261.333", shared: "117.758", cuda: "3.135", sharedSpeedup: "2.22×", cudaSpeedup: "37.57×" },
      { system: "Glycine + 2000 waters", zhSystem: "甘氨酸 + 2000 水", independent: "1414.079", shared: "599.405", cuda: "5.315", sharedSpeedup: "2.36×", cudaSpeedup: "112.77×" },
    ],
    note:
      "In a separate 500 ps 58-water test on one RTX 3090, the earlier CUDA implementation averaged 1.713 ms/step versus 2.506 ms/step on shared CPU (1.46×). With neighbor lists, measure both modes because list rebuilds and transfers can offset the gain.",
    zhNote:
      "另一次单 RTX 3090 的 58 水 500 ps 测试中，早期 CUDA 版平均耗时为 1.713 ms/步，共享 CPU 为 2.506 ms/步（1.46×）。启用邻表后应重新比较，重建和传输可能抵消收益。",
    source: {
      label: "Benchmark conditions and results",
      zhLabel: "计时条件与数据",
      href: "https://github.com/Zhang-pchao/plumed2/pull/2",
    },
  },
  references: [
    {
      authors: "Emanuele Grifoni, GiovanniMaria Piccini, and Michele Parrinello",
      title: "Microscopic Description of Acid-Base Equilibrium",
      details: "Proc. Natl. Acad. Sci. U. S. A. 2019, 116, 4054–4057",
      doi: "https://doi.org/10.1073/pnas.1819771116",
    },
    {
      authors: "Emanuele Grifoni, GiovanniMaria Piccini, and Michele Parrinello",
      title: "Tautomeric Equilibrium in Condensed Phases",
      details: "J. Chem. Theory Comput. 2020, 16, 6027–6031",
      doi: "https://doi.org/10.1021/acs.jctc.0c00519",
    },
    {
      authors: "Pengchao Zhang, Axel Tosello Gardini, Xuefei Xu, and Michele Parrinello",
      title: "Intramolecular and Water Mediated Tautomerism of Solvated Glycine",
      details: "J. Chem. Inf. Model. 2024, 64, 3599–3604",
      doi: "https://doi.org/10.1021/acs.jcim.4c00273",
    },
    {
      authors: "Pengchao Zhang and Xuefei Xu",
      title: "Modulation of Electric Field and Interface on Competitive Reaction Mechanisms",
      details: "J. Chem. Theory Comput. 2025, 21, 6584–6593",
      doi: "https://doi.org/10.1021/acs.jctc.5c00705",
    },
    {
      authors: "Pengchao Zhang and Xuefei Xu",
      title: "Propensity of Water Self-Ions at Air(Oil)–Water Interfaces Revealed by Deep Potential Molecular Dynamics with Enhanced Sampling",
      details: "Langmuir 2025, 41, 3675–3683",
      doi: "https://doi.org/10.1021/acs.langmuir.4c05004",
    },
    {
      authors: "Bowen Zhang, Pengchao Zhang, and Xuefei Xu",
      title: "Solvent Effect on the Electrocatalytic Nitrogen Reduction Reaction: A Deep Potential Molecular Dynamics Simulation with Enhanced Sampling for the Case of the Ruthenium Single Atom Catalyst",
      details: "J. Mater. Chem. A 2026, 14, 7109–7120",
      doi: "https://doi.org/10.1039/D5TA09029F",
    },
  ],
};

export const dpgen2CvFilterGuide = {
  title: "CV-Aware Candidate Selection in DPGEN2",
  zhTitle: "DPGEN2 中基于 PLUMED CV 的候选构型筛选",
  summary:
    "An active-learning workflow that keeps the original model-deviation trust window, then restricts candidates to user-defined PLUMED collective-variable regions and spreads the final labeling budget across the selected CV space. The worked example follows a 20 ps water-autoionization trajectory and links directly to the Reactive Soft-Voronoi guide used to define the reaction coordinates.",
  zhSummary:
    "该主动学习流程保留原有的模型偏差可信区间，随后用用户定义的 PLUMED 集体变量区域筛选候选构型，并在指定 CV 空间内分配最终标注预算。完整示例采用短时间水自电离轨迹，并与定义反应坐标的 Reactive Soft-Voronoi 教程直接联动。",
  reviewedCommit: "b528c1c51cbeaa8f5488f7cf6f14431c81e49351",
  installCode: `git clone --branch plumed-cv-filter https://github.com/Zhang-pchao/dpgen2.git
cd dpgen2
python -m pip install -e .

# After adapting input.json and the templates:
dpgen2 submit input.json`,
  status:
    "The implementation currently lives on the Zhang-pchao/dpgen2 branch plumed-cv-filter and is proposed upstream in deepmodeling/dpgen2 PR #372. Pin the branch or commit and check the PR before production use.",
  zhStatus:
    "当前实现位于 Zhang-pchao/dpgen2 的 plumed-cv-filter 分支，并已通过 deepmodeling/dpgen2 PR #372 向上游提交。生产使用前应固定分支或 commit，并检查 PR 的最新状态。",
  sections: [
    { id: "overview", label: "Overview", zhLabel: "概览" },
    { id: "logic", label: "Selection logic", zhLabel: "筛选逻辑" },
    { id: "configuration", label: "DPGEN2 configuration", zhLabel: "DPGEN2 配置" },
    { id: "plumed", label: "PLUMED coordinates", zhLabel: "PLUMED 反应坐标" },
    { id: "sampling", label: "Coverage policies", zhLabel: "覆盖策略" },
    { id: "water-case", label: "Water case", zhLabel: "水自电离案例" },
    { id: "audit", label: "Audit outputs", zhLabel: "审计输出" },
    { id: "reproducibility", label: "Reproducibility", zhLabel: "复现与边界" },
  ],
  links: [
    {
      label: "Feature branch",
      zhLabel: "功能分支",
      href: "https://github.com/Zhang-pchao/dpgen2/tree/plumed-cv-filter",
    },
    {
      label: "Selector source",
      zhLabel: "筛选器源码",
      href: "https://github.com/Zhang-pchao/dpgen2/blob/plumed-cv-filter/dpgen2/exploration/selector/plumed_cv_filter.py",
    },
    {
      label: "Input documentation",
      zhLabel: "输入参数文档",
      href: "https://github.com/Zhang-pchao/dpgen2/blob/plumed-cv-filter/docs/input.md#plumed-cv-candidate-filtering",
    },
    {
      label: "Focused tests",
      zhLabel: "聚焦测试",
      href: "https://github.com/Zhang-pchao/dpgen2/blob/plumed-cv-filter/tests/exploration/test_plumed_cv_filter.py",
    },
    {
      label: "Upstream PR #372",
      zhLabel: "上游 PR #372",
      href: "https://github.com/deepmodeling/dpgen2/pull/372",
    },
    {
      label: "Download example bundle",
      zhLabel: "下载示例文件",
      href: "https://github.com/Zhang-pchao/Zhang-pchao.github.io/tree/main/assets/dpgen2-cv-filter/examples",
    },
  ],
  principleText:
    "Model deviation and collective variables answer different questions. Model deviation estimates committee disagreement; a CV identifies the reaction space that matters for the scientific problem. Applying them in sequence prevents the CV window from admitting low-information frames and prevents the uncertainty gate from spending the entire labeling budget in a frequently visited, chemically uninteresting basin.",
  zhPrincipleText:
    "模型偏差与集体变量回答的是两个不同问题：模型偏差衡量委员会模型之间的分歧，CV 则定义当前科学问题所关注的反应空间。按顺序组合二者，既避免 CV 区间纳入信息量过低的构型，也避免不确定性筛选把全部标注预算消耗在高频访问但化学意义有限的势阱中。",
  stages: [
    {
      number: "01",
      title: "Model-deviation trust window",
      zhTitle: "模型偏差可信区间",
      text: "Retain frames whose maximum force model deviation lies between level_f_lo and level_f_hi.",
      zhText: "保留最大模型力偏差位于 level_f_lo 与 level_f_hi 之间的构型。",
    },
    {
      number: "02",
      title: "Named CV regions",
      zhTitle: "命名 CV 区域",
      text: "Conditions inside one region are ANDed; regions are ORed. Bounds are lower-inclusive and upper-exclusive.",
      zhText: "同一区域内的条件取交集，不同区域之间取并集；区间下界包含、上界不包含。",
    },
    {
      number: "03",
      title: "CV-space coverage",
      zhTitle: "CV 空间覆盖",
      text: "Spread a finite quota across one-dimensional bins or a two-dimensional grid instead of following trajectory density.",
      zhText: "将有限候选配额分散到一维分箱或二维网格，而不是跟随轨迹自身的高密度分布。",
    },
    {
      number: "04",
      title: "Candidate dataset and audit",
      zhTitle: "候选数据集与审计记录",
      text: "Write selected configurations together with frame, time, CV, model-deviation, region, and bin or cell provenance.",
      zhText: "输出候选构型，并同步记录帧号、时间、CV、模型偏差、所属区域及分箱或网格来源。",
    },
  ],
  configIntro:
    "The CV field names are not hard-coded chemistry labels. Every key in conditions must exactly match a field in the PLUMED #! FIELDS header. Keep one condition for a one-CV filter; add more conditions for an AND constraint; use several named regions for disjoint intervals or reaction classes.",
  zhConfigIntro:
    "CV 名称不是针对某类反应硬编码的关键词。conditions 中的每个键必须与 PLUMED #! FIELDS 表头完全一致。只保留一个 condition 即为单 CV 筛选；在同一区域增加条件表示交集；使用多个命名区域可表达不连续区间或不同反应类别。",
  configCode: `"explore": {
  "type": "lmp",
  "config": {
    "command": "lmp",
    "plm_output_file": "COLVAR"
  },
  "convergence": {
    "type": "fixed-levels",
    "level_f_lo": 0.05,
    "level_f_hi": 0.10
  },
  "cv_filter": {
    "regions": [
      {
        "name": "transition_segment",
        "conditions": {
          "separation": [1.0, 2.0],
          "reaction_progress": [0.25, 1.50]
        }
      },
      {
        "name": "separated_segment",
        "conditions": {
          "separation": [6.0, 8.0],
          "reaction_progress": [1.0, 1.75]
        }
      }
    ],
    "sampling": {
      "mode": "grid",
      "grid": {
        "reaction_progress": 10,
        "separation": 10
      },
      "within_bin": "max_deviation",
      "seed": 20260823,
      "min_frame_gap": 0
    },
    "time_alignment": {
      "start": 0.0,
      "step": 0.01,
      "atol": 1e-6
    }
  }
}`,
  configRows: [
    {
      key: "plm_output_file",
      meaning: "File written by PLUMED PRINT and collected from every LAMMPS exploration task. It defaults to COLVAR and must be a file name, not a path.",
      zhMeaning: "由 PLUMED PRINT 写出，并从每个 LAMMPS 探索任务收集的文件；默认为 COLVAR，且必须是文件名而不是路径。",
    },
    {
      key: "regions[].name",
      meaning: "Stable label recorded in CSV/JSON audits; use it to distinguish reaction classes or disjoint windows.",
      zhMeaning: "写入 CSV/JSON 审计文件的稳定标签，用于区分反应类别或不连续区间。",
    },
    {
      key: "regions[].conditions",
      meaning: "Exact COLVAR field names mapped to [lower, upper) intervals; conditions in one region are ANDed.",
      zhMeaning: "将 COLVAR 精确字段名映射到 [lower, upper) 区间；同一区域内条件取交集。",
    },
    {
      key: "sampling",
      meaning: "Optional explicit random, uniform, grid, or report policy. Omit it for inferred one- or two-CV coverage.",
      zhMeaning: "可选的 random、uniform、grid 或 report 策略；省略时自动推断一维或二维覆盖。",
    },
    {
      key: "time_alignment",
      meaning: "Required fail-closed check that COLVAR time equals start + frame × step; atol defaults to 1e-6.",
      zhMeaning: "必填的失败关闭检查，核对 COLVAR 时间是否满足 start + frame × step；atol 默认为 1e-6。",
    },
  ],
  plumedIntro:
    "The water example uses the Reactive Soft-Voronoi actions to describe ion formation and OH⁻/H₃O⁺ separation without fixing the identity of a particular oxygen. The PRINT labels reaction_progress and separation become the DPGEN2 condition keys.",
  zhPlumedIntro:
    "水体系示例使用 Reactive Soft-Voronoi Action 描述离子生成以及 OH⁻/H₃O⁺ 分离，不预先固定某个氧原子的离子身份。PRINT 中的 reaction_progress 与 separation 标签直接成为 DPGEN2 的 condition 键。",
  plumedCode: `UNITS LENGTH=A
LOAD FILE=/absolute/path/to/ReactiveVoronoi.so

WaterO: GROUP ATOMS=1-172:3
WaterH: GROUP ATOMS=2-173:3,3-174:3

reaction_progress: VORONOI_COORDINATION ...
separation: VORONOI_DISTANCE ...

PRINT ARG=reaction_progress,separation STRIDE=10 FILE=COLVAR RESTART=NO`,
  plumedNotes: [
    {
      text: "Match PRINT STRIDE to the DPGEN2 trajectory frequency, then set time_alignment.start and step so every COLVAR row is bound to the correct trajectory frame.",
      zhText: "使 PRINT STRIDE 与 DPGEN2 轨迹输出频率一致，并设置 time_alignment.start 和 step，使每行 COLVAR 与正确的轨迹帧对齐。",
    },
    {
      text: "The condition key follows the label before the colon and is independent of PRINT column order.",
      zhText: "condition 键来自冒号前的 PLUMED 标签，与 PRINT 中的列顺序无关。",
    },
    {
      text: "Region bounds use the units written to COLVAR. This example explicitly uses angstroms through UNITS LENGTH=A.",
      zhText: "区域边界采用 COLVAR 实际写出的单位；本例通过 UNITS LENGTH=A 明确使用 Å。",
    },
    {
      text: "Compile a custom Action with the same PLUMED installation used by LAMMPS, then load the resulting shared library with LOAD.",
      zhText: "自定义 Action 应使用与 LAMMPS 相同的 PLUMED 安装编译，再通过 LOAD 载入共享库。",
    },
  ],
  samplingIntro:
    "Uniform CV coverage is the default because random frame selection reproduces the trajectory density and may over-sample a single basin. If a region has fewer eligible frames than its nominal share, the remaining quota is redistributed to regions that can still supply candidates. Explicit policies remain available when density-weighted sampling or the original report behavior is desired.",
  zhSamplingIntro:
    "默认采用均匀 CV 覆盖，因为随机按帧抽取会复现轨迹密度，容易在单个势阱中重复取样。如果某个区域的合格帧少于名义配额，剩余名额会重新分配给仍有候选帧的区域。当确实需要密度加权抽样或原始 report 行为时，仍可显式选择对应策略。",
  samplingModes: [
    {
      mode: "default",
      use: "One shared CV → 10 bins; two shared CVs → 10 × 10 grid. Pick the largest force deviation in each populated bin or cell.",
      zhUse: "一个公共 CV → 10 个分箱；两个公共 CV → 10 × 10 网格；每个非空分箱或网格内优先取最大力偏差。",
    },
    {
      mode: "uniform",
      use: "Explicit one-CV field and bin count, with random or maximum-deviation selection inside each bin.",
      zhUse: "显式指定一维 CV 字段和分箱数，并在每个分箱内随机或按最大模型偏差选择。",
    },
    {
      mode: "grid",
      use: "Explicit two-CV grid, optional region weights, reproducible seed, and minimum frame gap. With a nonzero gap, inspect regional counts and underfilled_quota rather than assuming the requested quota is filled.",
      zhUse: "显式指定二维 CV 网格，并可设置区域权重、可复现随机种子及最小帧间隔。使用非零间隔时，应检查各区域数量与 underfilled_quota，不能默认总配额一定填满。",
    },
    {
      mode: "random",
      use: "Randomly sample CV-eligible candidate frames. Reproducible with a seed, but follows trajectory density.",
      zhUse: "从满足 CV 条件的候选帧中随机抽取；可用 seed 复现，但会跟随轨迹密度。",
    },
    {
      mode: "report",
      use: "Retain the original convergence report's maximum-deviation or random candidate policy after CV filtering.",
      zhUse: "在 CV 筛选后继续使用原 convergence report 的最大偏差或随机候选策略。",
    },
  ],
  waterCaseIntro:
    "A bounded one-iteration smoke test reused four committee models and one model to drive a 20 ps PLUMED/LAMMPS trajectory. Of 2001 aligned frames, 723 passed the 0.05–0.10 eV Å⁻¹ model-deviation trust gate, 192 entered the two target CV regions, and an explicit 10 × 10 grid selected 40 frames with equal 20-frame region quotas. The table below shows the three highest-deviation selections from each region.",
  zhWaterCaseIntro:
    "一次有界的一轮 smoke test 复用了四个委员会模型，并用其中一个模型驱动 20 ps 的 PLUMED/LAMMPS 轨迹。2001 个对齐帧中，723 帧通过 0.05–0.10 eV Å⁻¹ 的模型偏差可信区间，192 帧进入两个目标 CV 区域，显式 10 × 10 网格最终按两个区域各 20 帧的配额选择 40 帧。下表列出每个区域中模型偏差最高的 3 个入选帧。",
  metrics: [
    { value: "2001", label: "Aligned trajectory frames", zhLabel: "对齐轨迹帧" },
    { value: "723", label: "Trust-window candidates", zhLabel: "模型偏差可信区间候选帧" },
    { value: "192", label: "CV-eligible frames", zhLabel: "满足 CV 区域的帧" },
    { value: "40", label: "Grid-selected frames", zhLabel: "网格最终选择帧" },
  ],
  figure: "/assets/dpgen2-cv-filter/water-autoionization-selection.png",
  figureAlt:
    "Three-stage DPGEN2 candidate-selection figure showing the model-deviation trust gate, two water-autoionization CV regions, and the final grid-selected frames.",
  zhFigureAlt:
    "DPGEN2 三阶段候选筛选图，依次展示模型偏差可信区间、两个水自电离 CV 区域及最终网格选择帧。",
  figureCaption:
    "Verified integration run 153664 at reviewed commit 26f9c760. The pipeline is 2001 trajectory frames → 723 trust candidates → 192 CV-eligible frames → 40 selected frames. The two regions receive equal 20-frame quotas; within each selected 10 × 10 grid cell, the frame with the largest force model deviation is retained. Offline gap checks selected 40/40/40/34 frames at 0/5/10/20-frame gaps; reversing region order produced identical frame IDs at every tested gap. This teacher-label smoke test demonstrates workflow plumbing and provenance, not first-principles labeling or physical convergence.",
  zhFigureCaption:
    "来自已验证的集成测试 run 153664，对应核对 commit 26f9c760。筛选流程为 2001 个轨迹帧 → 723 个模型偏差候选帧 → 192 个满足 CV 区域的帧 → 40 个最终选择帧。两个区域各分配 20 帧；在 10 × 10 网格的每个入选单元中保留最大模型力偏差帧。离线间隔检查在 0/5/10/20 帧间隔下分别选择 40/40/40/34 帧；反转区域顺序后，各间隔下的入选帧 ID 均完全一致。该 teacher-label smoke test 只验证工作流联通与来源记录，不代表第一性原理标注或物理收敛。",
  selectedRows: [
    { frame: "846", time: "8.46", progress: "0.788062", separation: "1.372506", deviation: "0.09676630", region: "transition_segment" },
    { frame: "851", time: "8.51", progress: "1.083560", separation: "1.889583", deviation: "0.09152147", region: "transition_segment" },
    { frame: "993", time: "9.93", progress: "1.220774", separation: "1.787615", deviation: "0.08296670", region: "transition_segment" },
    { frame: "1399", time: "13.99", progress: "1.407387", separation: "7.588436", deviation: "0.07545070", region: "separated_segment" },
    { frame: "1820", time: "18.20", progress: "1.237747", separation: "6.834163", deviation: "0.06811833", region: "separated_segment" },
    { frame: "1468", time: "14.68", progress: "1.005526", separation: "6.772462", deviation: "0.06803741", region: "separated_segment" },
  ],
  auditIntro:
    "The selector writes machine-readable audit files beside the selected DeepMD dataset. These records are the first place to check whether a selection rule behaved as intended.",
  zhAuditIntro:
    "筛选器会在最终 DeepMD 数据集旁写出机器可读的审计文件。判断筛选规则是否符合预期时，应优先检查这些记录。",
  auditFiles: [
    {
      file: "cv_selection.csv",
      content: "One row per selected frame: trajectory and frame index, PLUMED time, CV values, maximum force deviation, matched regions, and bin or cell provenance.",
      zhContent: "每个选择帧一行：轨迹与帧号、PLUMED 时间、CV 数值、最大模型力偏差、命名区域及分箱或网格来源。",
    },
    {
      file: "cv_selection_summary.json",
      content: "Global counts, interval semantics, sampling policy, region populations, selected cells, frame-gap rejections, and underfilled quota.",
      zhContent: "全局计数、区间语义、采样策略、各区域样本量、选择网格、帧间隔拒绝数及未填满配额。",
    },
  ],
  auditCode: `traj_idx,frame_idx,time,max_devi_f,region_names,cell_or_bin,...
0,846,8.46,0.09676630,transition_segment,"transition_segment:reaction_progress=4,separation=3",...
0,851,8.51,0.09152147,transition_segment,"transition_segment:reaction_progress=6,separation=8",...
0,1399,13.99,0.07545070,separated_segment,"separated_segment:reaction_progress=5,separation=7",...`,
  reproducibilitySteps: [
    {
      text: "Clone Zhang-pchao/dpgen2 at branch plumed-cv-filter and install the checkout in editable mode with python -m pip install -e .",
      zhText: "克隆 Zhang-pchao/dpgen2 的 plumed-cv-filter 分支，并用 python -m pip install -e . 进行开发者模式安装。",
    },
    {
      text: "Prepare committee models, a structure, matching LAMMPS/PLUMED templates, a COLVAR PRINT stride identical to traj_freq, and explicit time-alignment start and step values.",
      zhText: "准备委员会模型、初始结构及相互匹配的 LAMMPS/PLUMED 模板，使 COLVAR PRINT stride 与 traj_freq 一致，并显式填写时间对齐的 start 和 step。",
    },
    {
      text: "Start with one short iteration, run dpgen2 submit input.json, and verify trajectory, model-deviation, and COLVAR frame counts before interpreting candidates.",
      zhText: "先运行一轮短测试，执行 dpgen2 submit input.json，并在解释候选结果前核对轨迹、模型偏差与 COLVAR 帧数。",
    },
    {
      text: "Inspect cv_selection.csv and cv_selection_summary.json, then visualize CV coverage before increasing MD length or labeling cost.",
      zhText: "检查 cv_selection.csv 与 cv_selection_summary.json，并先可视化 CV 覆盖，再增加 MD 长度或标注成本。",
    },
  ],
  limitations: [
    {
      text: "A CV filter focuses an existing uncertainty signal; it does not prove that the chosen CV is complete or that selected frames are chemically independent.",
      zhText: "CV 筛选只是聚焦已有的不确定性信号；它不能证明所选 CV 完备，也不能证明候选构型在化学上相互独立。",
    },
    {
      text: "The water run used a DeePMD teacher for a functional labeling smoke test. Replace it with a validated first-principles FP stage for scientific dataset generation.",
      zhText: "水体系测试使用 DeePMD teacher 验证标注链路；正式生成科学数据集时应替换为经过验证的第一性原理 FP 阶段。",
    },
    {
      text: "Time, units, field names, and frame counts fail closed. Do not bypass these checks to accept a partially aligned trajectory.",
      zhText: "时间、单位、字段名与帧数均采用失败关闭检查；不要绕过这些检查去接受部分对齐的轨迹。",
    },
    {
      text: "More than two coverage dimensions require an explicit sampling design; a dense high-dimensional grid is not inferred automatically.",
      zhText: "超过二维的覆盖空间需要显式设计采样策略；程序不会自动推断稠密的高维网格。",
    },
  ],
  exampleLinks: [
    { label: "JSON fragment", zhLabel: "JSON 配置片段", href: "/assets/dpgen2-cv-filter/examples/explore.cv-filter.fragment.json" },
    { label: "PLUMED template", zhLabel: "PLUMED 模板", href: "/assets/dpgen2-cv-filter/examples/template.plumed" },
    { label: "LAMMPS template", zhLabel: "LAMMPS 模板", href: "/assets/dpgen2-cv-filter/examples/template.lammps" },
    { label: "Audit CSV", zhLabel: "审计 CSV", href: "/assets/dpgen2-cv-filter/examples/cv_selection.example.csv" },
    { label: "Audit summary", zhLabel: "审计汇总", href: "/assets/dpgen2-cv-filter/examples/cv_selection_summary.example.json" },
    { label: "Plot script", zhLabel: "绘图脚本", href: "/assets/dpgen2-cv-filter/examples/plot_cv_selection.py" },
  ],
};

export const technicalNotes = [
  {
    title: "Water self-ions at interfaces: from double layers to Voronoi CVs",
    zhTitle: "界面水自解离离子：从双分子层分布到 Voronoi CV",
    category: "Interfacial ions",
    zhCategory: "界面离子",
    system:
      "Air-water and air(oil)-water slab systems; H₃O⁺/OH⁻ identity, charge, distance, diffusion, and interfacial location.",
    zhSystem:
      "空气-水与空气（油）-水 slab 体系；H₃O⁺/OH⁻ 的身份、电荷、距离、扩散和界面位置。",
    tags: ["H₃O⁺", "OH⁻", "Voronoi CV", "OPES-DPMD", "slab"],
    description:
      "A case note on turning an interfacial acidity question into reusable CVs, analysis scripts, diffusion checks, and figure workflows.",
    zhDescription:
      "记录如何把界面酸碱性问题转化为可复用的 CV、分析脚本、扩散检查和作图流程。",
    value:
      "The reusable part is the decision record: how to define where an ion is, which ion it is, and whether an apparent interfacial preference is robust to the coordinate choice.",
    zhValue:
      "真正值得备份的是方法判断：怎样定义离子在哪里、它是哪一种离子，以及表观界面偏好是否依赖坐标选择。",
    status: "Field note",
    zhStatus: "研究札记",
    links: [
      {
        label: "Paper: air-water double layer",
        zhLabel: "论文：空气-水界面双分子层分布",
        href: "https://doi.org/10.1021/acsphyschemau.3c00076",
      },
      {
        label: "Paper: air(oil)-water interfaces",
        zhLabel: "论文：空气（油）-水界面",
        href: "https://doi.org/10.1021/acs.langmuir.4c05004",
      },
      {
        label: "Code: DoubleLayerAirWater",
        zhLabel: "代码：DoubleLayerAirWater",
        href: "https://github.com/Zhang-pchao/DoubleLayerAirWater",
      },
      {
        label: "Code: OilWaterInterface Voronoi CVs",
        zhLabel: "代码：OilWaterInterface Voronoi CVs",
        href: "https://github.com/Zhang-pchao/OilWaterInterface/tree/main/Voronoi_CVs",
      },
    ],
  },
  {
    title: "Glycine tautomerism: proton transfer as a model-CV-sampling problem",
    zhTitle: "甘氨酸互变异构：把质子转移作为模型-CV-采样耦合问题",
    category: "Reactive sampling",
    zhCategory: "反应采样",
    system:
      "Solvated glycine; intramolecular, H₃O⁺-mediated, and OH⁻-mediated proton-transfer pathways.",
    zhSystem:
      "水溶液中的甘氨酸；分子内、H₃O⁺ 介导和 OH⁻ 介导的质子转移路径。",
    tags: ["glycine", "DeePKS", "DeePMD", "OPES", "proton transfer"],
    description:
      "Connects ab initio and DeePKS/DeePMD model building, OPES enhanced sampling, Voronoi CVs, kinetics, and movie post-processing.",
    zhDescription:
      "串联从 ab initio 与 DeePKS/DeePMD 建模，到 OPES 增强采样、Voronoi CV、动力学分析和视频后处理的流程。",
    value:
      "Use this as a casebook for why low training loss is not enough: the reaction coordinate, water-ion identity, model coverage, and trajectory evidence have to agree.",
    zhValue:
      "这类笔记的价值在于说明为什么训练 loss 低还不够：反应坐标、水自离子身份、模型覆盖范围和轨迹证据必须相互一致。",
    status: "Field note",
    zhStatus: "研究札记",
    links: [
      {
        label: "Paper: solvated glycine tautomerism",
        zhLabel: "论文：溶液中甘氨酸互变异构",
        href: "https://doi.org/10.1021/acs.jcim.4c00273",
      },
      {
        label: "Code: GlycineTautomerism",
        zhLabel: "代码：GlycineTautomerism",
        href: "https://github.com/Zhang-pchao/GlycineTautomerism",
      },
      {
        label: "Code: Voronoi collective variables",
        zhLabel: "代码：Voronoi 集体变量",
        href: "https://github.com/Zhang-pchao/GlycineTautomerism/tree/main/Voronoi_collective_variables",
      },
      {
        label: "Workflow: enhanced sampling inputs",
        zhLabel: "工作流：增强采样输入",
        href: "https://github.com/Zhang-pchao/GlycineTautomerism/tree/main/Enhanced_Sampling",
      },
    ],
  },
  {
    title: "Ion-regulated nanobubbles: from bulk N₂ bubbles to TiO₂-water interfaces",
    zhTitle: "离子调控纳米气泡：从体相 N₂ 气泡到 TiO₂-水界面",
    category: "Nanobubbles",
    zhCategory: "纳米气泡",
    system:
      "Nitrogen nanobubbles in water and near TiO₂-water interfaces; H₃O⁺/OH⁻ environments, N₂ clusters, surface species, and bubble stability.",
    zhSystem:
      "水中及 TiO₂-水界面附近的氮气纳米气泡；H₃O⁺/OH⁻ 环境、N₂ 团簇、表面物种和气泡稳定性。",
    tags: ["nanobubble", "N₂", "TiO₂-water", "Deep Potential", "cluster analysis"],
    description:
      "Bridges ion-modulated bubble dissolution and stability with surface-assisted bubble nucleation, using DP training, OPES-DPMD, cluster tracking, and movie/figure workflows.",
    zhDescription:
      "把离子调控气泡溶解/稳定性与表面辅助气泡成核联系起来，覆盖 DP 训练、OPES-DPMD、团簇追踪和图/视频后处理。",
    value:
      "This backs up choices that generic AI cannot infer from package docs: what counts as the bubble, how to track it through PBC, and how ions, N₂, and surface species are separated in analysis.",
    zhValue:
      "这类备份记录的是通用 AI 难以从软件文档中推断的选择：怎样定义气泡、如何跨 PBC 追踪，以及分析中如何区分离子、N₂ 和表面物种。",
    status: "Field note",
    zhStatus: "研究札记",
    links: [
      {
        label: "Paper: ion-regulated N₂ nanobubbles",
        zhLabel: "论文：离子调控 N₂ 纳米气泡",
        href: "https://doi.org/10.1021/jacs.4c06641",
      },
      {
        label: "Paper: ion-modulated Ostwald ripening",
        zhLabel: "论文：离子调控 Ostwald 熟化动力学",
        href: "https://doi.org/10.1021/jacs.6c08865",
      },
      {
        label: "Code: N2BubbleIon",
        zhLabel: "代码：N2BubbleIon",
        href: "https://github.com/Zhang-pchao/N2BubbleIon",
      },
      {
        label: "Paper: TiO₂-water nanobubble nucleation",
        zhLabel: "论文：TiO₂-水界面纳米气泡成核",
        href: "https://doi.org/10.1021/jacs.6c05480",
      },
      {
        label: "Code: OPES-DPMD-Bubble-TiO2",
        zhLabel: "代码：OPES-DPMD-Bubble-TiO2",
        href: "https://github.com/Zhang-pchao/research/tree/main/OPES-DPMD-Bubble-TiO2",
      },
    ],
  },
];

export const recommendedResourceGroups = [
  {
    title: "Foundations, Computing, and Academic Workflow",
    zhTitle: "基础、计算与学术工作流",
    resources: [
      {
        title: "Theory and Computing Physics Guide",
        href: "https://chriswenchen.github.io/theory-computing-physics-guide/",
        description:
          "Computing environments and software for theoretical and computational physics.",
        zhDescription: "理论与计算物理中的计算环境和常用软件整理。",
      },
      {
        title: "CS Self-Learning Guide",
        href: "https://csdiy.wiki/",
        description: "Computer-science courses and structured self-study pathways.",
        zhDescription: "计算机科学课程和系统自学路线整理。",
      },
      {
        title: "Liu Group Tutorials",
        href: "http://jianliugroup.pku.edu.cn/tutorials.html",
        description: "Tutorials on computational chemistry and molecular simulation.",
        zhDescription: "计算化学与分子模拟相关教程。",
      },
      {
        title: "Cheng Group Wiki",
        href: "https://wiki.cheng-group.net/",
        description: "Group notes on computational chemistry and atomistic simulation.",
        zhDescription: "计算化学和原子尺度模拟相关组内笔记。",
      },
      {
        title: "Overleaf",
        href: "https://www.overleaf.com/",
        description: "Online LaTeX writing and collaboration.",
        zhDescription: "在线 LaTeX 写作与协作平台。",
      },
      {
        title: "GitHub",
        href: "https://github.com/",
        description: "Code hosting, version control, and collaboration.",
        zhDescription: "代码托管、版本控制与协作平台。",
      },
      {
        title: "Google Scholar",
        href: "https://scholar.google.com/",
        description: "Academic literature search and citation tracking.",
        zhDescription: "学术文献检索和引用追踪工具。",
      },
      {
        title: "Academic Tree",
        href: "https://academictree.org/chemistry/index.php",
        description: "Academic genealogy for chemistry researchers.",
        zhDescription: "化学研究者学术谱系查询。",
      },
    ],
  },
  {
    title: "Molecular Simulation Engines and Atomistic Workflows",
    zhTitle: "分子模拟引擎与原子尺度工作流",
    resources: [
      {
        title: "LAMMPS",
        href: "https://www.lammps.org/",
        description: "A general-purpose molecular dynamics simulation package.",
        zhDescription: "通用分子动力学模拟软件。",
      },
      {
        title: "GROMACS",
        href: "https://manual.gromacs.org/documentation/current/index.html",
        description:
          "Current documentation for molecular dynamics simulations with GROMACS.",
        zhDescription: "GROMACS 分子动力学模拟的官方文档。",
      },
      {
        title: "i-PI",
        href: "https://docs.ipi-code.org/",
        description: "A Python interface for path-integral and atomistic simulations.",
        zhDescription: "用于路径积分和原子尺度模拟的 Python 接口。",
      },
      {
        title: "ASE",
        href: "https://docs.ase-lib.org/",
        description: "Python tools for setting up, running, and analyzing atomistic simulations.",
        zhDescription: "用于构建、运行和分析原子尺度模拟的 Python 工具。",
      },
      {
        title: "Atomistic Cookbook",
        href: "https://atomistic-cookbook.org/index.html",
        description: "Worked examples for atomistic simulation workflows.",
        zhDescription: "原子尺度模拟工作流的案例教程。",
      },
    ],
  },
  {
    title: "Enhanced Sampling and Free-Energy Methods",
    zhTitle: "增强采样与自由能方法",
    resources: [
      {
        title: "PLUMED",
        href: "https://www.plumed.org/download",
        description:
          "Software and documentation for free-energy calculations and enhanced sampling.",
        zhDescription: "自由能计算与增强采样软件及文档。",
      },
      {
        title: "MLcolvar",
        href: "https://mlcolvar.readthedocs.io/en/latest/index.html",
        description: "Machine-learning collective variables for enhanced sampling.",
        zhDescription: "用于增强采样的机器学习集体变量工具。",
      },
    ],
  },
  {
    title: "Electronic Structure and Quantum Chemistry",
    zhTitle: "电子结构与量子化学",
    resources: [
      {
        title: "CP2K",
        href: "https://www.cp2k.org/about",
        description:
          "An electronic-structure and atomistic simulation software package.",
        zhDescription: "电子结构和原子尺度模拟软件。",
      },
      {
        title: "ABACUS",
        href: "https://abacus.deepmodeling.com/en/latest/",
        description: "Open-source electronic-structure package for first-principles calculations.",
        zhDescription: "用于第一性原理计算的开源电子结构软件。",
      },
      {
        title: "ORCA",
        href: "https://www.faccts.de/docs#orca",
        description: "Quantum chemistry software and documentation.",
        zhDescription: "量子化学软件及文档。",
      },
      {
        title: "Truhlar Software",
        href: "https://truhlar.chem.umn.edu/computational-tools/software",
        description: "Computational chemistry software from the Truhlar group.",
        zhDescription: "Truhlar 课题组整理的计算化学软件。",
      },
      {
        title: "Atomistic Software",
        href: "https://atomistic.software/#/table",
        description: "Searchable table of atomistic modeling software.",
        zhDescription: "可检索的原子尺度建模软件列表。",
      },
    ],
  },
  {
    title: "Materials Databases and Benchmarking",
    zhTitle: "材料数据库与基准测试",
    resources: [
      {
        title: "Materials Project",
        href: "https://next-gen.materialsproject.org/",
        description: "Materials data, structures, and computational property records.",
        zhDescription: "材料数据、结构和计算性质数据库。",
      },
      {
        title: "Matbench Discovery",
        href: "https://matbench-discovery.materialsproject.org/",
        description:
          "A benchmark for machine-learning models in materials discovery.",
        zhDescription: "面向材料发现机器学习模型的基准测试。",
      },
    ],
  },
  {
    title: "Machine-Learned Atomistic Modeling and AI for Science",
    zhTitle: "机器学习原子尺度建模与 AI for Science",
    resources: [
      {
        title: "DeepModeling",
        href: "https://deepmodeling.com/",
        description:
          "Open-source tools for machine-learning-assisted molecular modeling.",
        zhDescription: "面向机器学习分子建模的开源工具生态。",
      },
      {
        title: "DeePMD-kit",
        href: "https://docs.deepmodeling.com/projects/deepmd/en/master/index.html",
        description: "Deep-potential model training and molecular dynamics.",
        zhDescription: "深度势能模型训练和分子动力学模拟工具。",
      },
      {
        title: "AI for Science Square",
        href: "https://www.aissquare.com/",
        description: "AI-for-science platform and workflow resources.",
        zhDescription: "AI for Science 平台与工作流资源。",
      },
    ],
  },
  {
    title: "Visualization and Trajectory Analysis",
    zhTitle: "可视化与轨迹分析",
    resources: [
      {
        title: "OVITO",
        href: "https://docs.ovito.org/python/index.html",
        description: "Python interface for atomistic visualization and analysis.",
        zhDescription: "原子尺度结构可视化与分析的 Python 接口。",
      },
      {
        title: "VMD",
        href: "https://www.ks.uiuc.edu/Research/vmd/",
        description: "Molecular visualization and trajectory analysis.",
        zhDescription: "分子可视化与轨迹分析软件。",
      },
    ],
  },
  {
    title: "Continuum and Multiscale Simulation",
    zhTitle: "连续介质与多尺度模拟",
    resources: [
      {
        title: "Basilisk",
        href: "https://basilisk.fr/",
        description: "Tools for computational fluid dynamics and interfacial flows.",
        zhDescription: "用于计算流体力学和界面流动的工具。",
      },
    ],
  },
  {
    title: "Coding and Local Development Assistance",
    zhTitle: "代码与本地开发辅助",
    resources: [
      {
        title: "OpenAI Codex",
        href: "https://openai.com/codex/",
        description: "Coding assistant for local development workflows.",
        zhDescription: "面向本地开发工作流的代码辅助工具。",
      },
    ],
  },
];

export const researchAreas = [
  {
    number: "01",
    title: "Deep-potential molecular dynamics and enhanced sampling",
    description:
      "Method development and integrated workflows that combine machine-learned potential-energy surfaces with free-energy and rare-event sampling.",
  },
  {
    number: "02",
    title: "Ion distributions and reactions at gas–liquid–solid interfaces",
    description:
      "Molecular mechanisms governing water self-ions, charge organization, solvation, and reactivity across heterogeneous aqueous interfaces.",
  },
  {
    number: "03",
    title: "Micro- and nanobubble dynamics",
    description:
      "Nucleation, dissolution, interfacial charge, and stability control of nanobubbles under changing chemical and thermal environments.",
  },
  {
    number: "04",
    title: "Competing reactions under coupled electric-field and interface effects",
    description:
      "How external fields, partial solvation, and ion-pair separation reshape reaction thermodynamics, kinetics, and preferred pathways.",
  },
];

export const researchProjects = [
  {
    topic: "Aqueous interfaces",
    title: "Water self-ions at air–water and oil–water interfaces",
    zhTitle: "空气-水与油-水界面的水自解离离子",
    description: "Deep-potential models, enhanced sampling, trajectories, and analysis tools.",
    zhDescription: "深度势能模型、增强采样、轨迹数据和分析工具。",
    href: "https://github.com/Zhang-pchao/OilWaterInterface",
  },
  {
    topic: "Nanobubbles",
    title: "Ion-regulated nitrogen nanobubble dynamics",
    zhTitle: "离子调控氮气纳米气泡动力学",
    description:
      "Simulation inputs and analysis for acidic, neutral, alkaline, and saline environments, including bulk nanobubble coarsening and Ostwald ripening.",
    zhDescription:
      "覆盖酸性、中性、碱性和盐溶液环境，以及体相纳米气泡粗化与 Ostwald 熟化的模拟输入和分析。",
    href: "https://github.com/Zhang-pchao/N2BubbleIon",
  },
  {
    topic: "Reactive chemistry",
    title: "Glycine tautomerism in water and electric fields",
    zhTitle: "水和电场中的甘氨酸互变异构",
    description: "Voronoi collective variables, trained models, and free-energy workflows.",
    zhDescription: "Voronoi 集体变量、训练模型和自由能计算工作流。",
    href: "https://github.com/Zhang-pchao/research/tree/main/GlycineEfield",
  },
  {
    topic: "Solid–water interfaces",
    title: "Nanobubble evolution near anatase (101)",
    zhTitle: "锐钛矿 (101)-水界面附近的纳米气泡演化",
    description: "OPES-DPMD inputs and analysis across interfacial ionic microenvironments.",
    zhDescription: "不同界面离子微环境下的 OPES-DPMD 输入与分析。",
    href: "https://github.com/Zhang-pchao/research/tree/main/OPES-DPMD-Bubble-TiO2",
  },
];

export const outreachLinks = [
  {
    title: "Ion-modulated Ostwald ripening of nitrogen nanobubble pairs",
    zhTitle: "离子调控氮气纳米气泡对的 Ostwald 熟化",
    href: "https://zhuanlan.zhihu.com/p/2063315948661108791",
    description:
      "Zhihu note introducing the JACS study of ion-modulated Ostwald ripening in nitrogen nanobubble pairs, including the rate order acidic > alkaline ≈ pure water > saline and the interfacial role of ion hydration and hydrogen-bond restructuring.",
    zhDescription:
      "知乎文章：介绍离子如何通过重排界面水、改变氢键网络和形成特定离子水合结构，调控氮气纳米气泡对的 Ostwald 熟化；熟化速率为酸性溶液 > 碱性溶液 ≈ 纯水 > 盐溶液，并指出 NaCl 界面离子水合结构形成阻碍气体迁移的微观屏障。",
  },
  {
    title: "DeePMD study of nitrogen nanobubble dynamics",
    zhTitle: "DeePMD 探究体相氮气纳米气泡演化",
    href: "https://mp.weixin.qq.com/s/ZiB_C1laE76r4SwGh6_hHQ",
    description: "WeChat feature on the JACS work using DeePMD to study ion-regulated nitrogen nanobubble dynamics.",
    zhDescription: "微信推送：介绍 JACS 工作中如何用 DeePMD 研究离子调控的体相氮气纳米气泡动态演化。",
  },
  {
    title: "DeePKS and ABACUS study of proton transfer in solution",
    zhTitle: "DeePKS+ABACUS 研究溶液中的质子转移",
    href: "https://mp.weixin.qq.com/s/qIgB2yBWz_ABVNwwTsz4SQ",
    description: "WeChat feature on combining deep-potential models, DeePKS, and ABACUS for proton-transfer simulations in solution.",
    zhDescription: "微信推送：介绍深度势能模型、DeePKS 和 ABACUS 结合研究溶液中质子转移过程。",
  },
  {
    title: "Electric-field and interface effects on competitive reactions",
    zhTitle: "电场与界面对竞争反应机制的调控",
    href: "https://www.cce.tsinghua.edu.cn/info/1012/4070.htm",
    description: "Tsinghua CCE research news on deep-potential simulations of solvated glycine under electric-field and interface effects.",
    zhDescription: "清华大学燃烧能源中心报道：通过深度势能分子动力学研究电场和界面对溶液中甘氨酸竞争反应机制的影响。",
  },
  {
    title: "Video report: glycine tautomerism in solution",
    zhTitle: "报告视频：溶液中甘氨酸互变异构",
    href: "https://www.bilibili.com/video/BV1D2b5zEEYx/",
    description: "Bilibili video report on electric-field and interface modulation of glycine tautomerism in solution.",
    zhDescription: "Bilibili 报告视频：电场与界面调控溶液中甘氨酸互变异构反应。",
  },
  {
    title: "Interface and ion environments control TiO₂-water nanobubbles",
    zhTitle: "界面与离子环境共同控制 TiO₂–水体系中的纳米气泡",
    href: "https://zhuanlan.zhihu.com/p/2032423240954541351",
    description: "Zhihu note on how surface chemistry, ion distributions, and interfacial charge jointly control nanobubble stability in TiO₂-water systems.",
    zhDescription: "知乎笔记：说明 TiO₂–水体系中表面化学改变离子环境，离子分布决定界面电荷，界面电荷进一步控制纳米气泡稳定性。",
  },
  {
    title: "Acidity and basicity of the air-water interface",
    zhTitle: "空气-水界面是中性、酸性，还是碱性？",
    href: "https://zhuanlan.zhihu.com/p/695737327",
    description: "Zhihu note explaining the long-standing debate on water self-ion preferences at the air-water interface.",
    zhDescription: "知乎笔记：解释水自离子界面偏好的长期争议，提出 H₃O⁺ 与 OH⁻ 在不同深度和浓度形成双分子层分布。",
  },
  {
    title: "Water self-ion preferences at air-water and oil-water interfaces",
    zhTitle: "增强采样 DPMD 揭示空气（油）-水界面水自离子的倾向",
    href: "https://zhuanlan.zhihu.com/p/20844844357",
    description: "Zhihu note comparing self-ion distributions at air-water and oil-water interfaces from enhanced-sampling DPMD.",
    zhDescription: "知乎笔记：比较空气-水和油-水界面的水自离子分布，说明油-水界面电荷分布与 OH⁻ 富集、H₃O⁺ 排斥之间的联系。",
  },
  {
    title: "H⁺ and OH⁻ regulate nitrogen nanobubble dynamics",
    zhTitle: "H⁺ 和 OH⁻ 调控体相纳米气泡的动态演化",
    href: "https://zhuanlan.zhihu.com/p/705998273",
    description: "Zhihu note on DPMD simulations and theoretical analysis of nitrogen nanobubbles under acidic and alkaline conditions.",
    zhDescription: "知乎笔记：用 DPMD 模拟和理论分析说明酸性条件促进 N₂ 纳米气泡溶解，而碱性条件下 OH⁻ 富集可能减缓气泡溶解。",
  },
  {
    title: "DPMD and enhanced sampling for glycine proton transfer",
    zhTitle: "DPMD+增强采样：溶液中甘氨酸异构化与质子转移",
    href: "https://zhuanlan.zhihu.com/p/695839138",
    description: "Zhihu note on glycine isomerization and proton-transfer simulations with DPMD and enhanced sampling.",
    zhDescription: "知乎笔记：介绍甘氨酸从中性形式转变为两性离子形式的三条路径，包括分子内质子转移以及 H₃O⁺/OH⁻ 参与的分子间质子转移。",
  },
];

export const publications = [
  {
    year: "2026",
    publishedOnline: "2026-10-08",
    dateSource: "https://api.crossref.org/works/10.1021/jacs.6c09391",
    journal: "J. Am. Chem. Soc.",
    title: "Interfacial Electric Fields in Water Nanodroplets Are Weakly Dependent on Curvature and pH",
    authors: "Gabriele Amante, Fortunata Panzera, Pengchao Zhang, Gabriele Centi, Jing Xie, Ali Hassanali, A. Marco Saitta, and Giuseppe Cassone",
    details: "Journal of the American Chemical Society 148(41), 44128–44137 (2026).",
    zhDetails: "Journal of the American Chemical Society 148(41), 44128–44137（2026）。",
    doi: "https://doi.org/10.1021/jacs.6c09391",
    pdf: "https://pubs.acs.org/jacsat/article-pdf/doi/10.1021/jacs.6c09391/68792499/jacs.6c09391.pdf",
    toc: "/assets/toc/jacs-2026-nanodroplet-electric-fields.png",
  },
  {
    year: "2026",
    journal: "J. Am. Chem. Soc.",
    title: "Ion-Modulated Ostwald Ripening Dynamics of Nitrogen Nanobubble Pairs",
    publishedOnline: "2026-07-22",
    dateSource: "https://api.crossref.org/works/10.1021/jacs.6c08865",
    authors: "Xiangdang Guo, Pengchao Zhang*, Chao Sun*, and Xuefei Xu*",
    details:
      "Journal of the American Chemical Society 148(30), 32412–32425 (2026).",
    zhDetails:
      "Journal of the American Chemical Society 148(30), 32412–32425（2026）。",
    doi: "https://doi.org/10.1021/jacs.6c08865",
    pdf: "/papers/jacs-2026-ion-modulated-ostwald-ripening.pdf",
    freeAccess: "https://pubs.acs.org/articlesonrequest/AOR-UGINE9JW5B5CQ4Z9HAXS",
    toc: "/assets/toc/jacs-2026-ion-modulated-ostwald-ripening.webp",
    featured: true,
  },
  {
    year: "2026",
    journal: "J. Am. Chem. Soc.",
    title: "Nanobubble Nucleation and Dissolution Near the Anatase (101)–Water Interface",
    publishedOnline: "2026-04-24",
    dateSource: "https://api.crossref.org/works/10.1021/jacs.6c05480",
    authors: "Pengchao Zhang, Yawen Gao, Changsheng Chen, Xiangdang Guo, Chao Sun*, and Xuefei Xu*",
    details: "Journal of the American Chemical Society 148, 18507–18517.",
    doi: "https://doi.org/10.1021/jacs.6c05480",
    pdf: "/papers/jacs-2026-anatase-nanobubble.pdf",
    code: "https://github.com/Zhang-pchao/research/tree/main/OPES-DPMD-Bubble-TiO2",
    freeAccess: "https://pubs.acs.org/articlesonrequest/AOR-BDZI3EDX8DYQMRPCX5I8",
    toc: "/assets/toc/jacs-2026-anatase-nanobubble.webp",
    featured: true,
  },
  {
    year: "2026",
    journal: "J. Mater. Chem. A",
    title:
      "Solvent Effect on the Electrocatalytic Nitrogen Reduction Reaction: A Deep Potential Molecular Dynamics Simulation with Enhanced Sampling for the Case of the Ruthenium Single Atom Catalyst",
    publishedOnline: "2026-01-19",
    dateSource: "/papers/jmca-2026-solvent-effect-nrr.pdf",
    authors: "Bowen Zhang, Pengchao Zhang, and Xuefei Xu*",
    details: "Journal of Materials Chemistry A 14, 7109–7120.",
    doi: "https://doi.org/10.1039/D5TA09029F",
    pdf: "/papers/jmca-2026-solvent-effect-nrr.pdf",
    code: "https://github.com/Zhang-pchao/research/tree/main/OPES-DPMD-NRR",
    toc: "/assets/toc/jmca-2026-solvent-effect-nrr.webp",
  },
  {
    year: "2025",
    journal: "ACS Appl. Mater. Interfaces",
    title:
      "Thermal Response of Nanobubble Suspensions under Freeze–Thaw Cycles through Experiment and Molecular Dynamics Simulations",
    publishedOnline: "2025-11-22",
    dateSource: "https://api.crossref.org/works/10.1021/acsami.5c17584",
    authors:
      "Yawen Gao, Pengchao Zhang, Hangyu Luo, Changsheng Chen, Jun Niu, Yongqiang Tang, Rongrong Wang, Mingbo Li, Xuefei Xu*, and Chao Sun*",
    details: "ACS Applied Materials & Interfaces 17(49), 67284–67294.",
    doi: "https://doi.org/10.1021/acsami.5c17584",
    pdf: "/papers/acs-ami-2025-freeze-thaw-nanobubbles.pdf",
    code: "https://github.com/Zhang-pchao/research/tree/main/GMX_Ethanol_N2_H2O_Slab",
    toc: "/assets/toc/acs-ami-2025-freeze-thaw-nanobubbles.webp",
  },
  {
    year: "2025",
    journal: "J. Chem. Theory Comput.",
    title: "Modulation of Electric Field and Interface on Competitive Reaction Mechanisms",
    publishedOnline: "2025-06-20",
    dateSource: "https://api.crossref.org/works/10.1021/acs.jctc.5c00705",
    authors: "Pengchao Zhang and Xuefei Xu*",
    details: "Journal of Chemical Theory and Computation 21(13), 6584–6593.",
    doi: "https://doi.org/10.1021/acs.jctc.5c00705",
    pdf: "/papers/jctc-2025-electric-field-interface.pdf",
    code: "https://github.com/Zhang-pchao/research/tree/main/GlycineEfield",
    freeAccess: "https://pubs.acs.org/articlesonrequest/AOR-NMVU6VAHH7GKQHZNMPMC",
    toc: "/assets/toc/jctc-2025-electric-field-interface.webp",
    featured: true,
  },
  {
    year: "2025",
    journal: "Langmuir",
    title:
      "Propensity of Water Self-Ions at Air(Oil)–Water Interfaces Revealed by Deep Potential Molecular Dynamics with Enhanced Sampling",
    publishedOnline: "2025-01-30",
    dateSource: "https://api.crossref.org/works/10.1021/acs.langmuir.4c05004",
    authors: "Pengchao Zhang and Xuefei Xu*",
    details: "Langmuir 41(5), 3675–3683.",
    doi: "https://doi.org/10.1021/acs.langmuir.4c05004",
    pdf: "/papers/langmuir-2025-water-self-ions.pdf",
    code: "https://github.com/Zhang-pchao/OilWaterInterface",
    preprint: { label: "arXiv", href: "https://arxiv.org/abs/2404.07027" },
    toc: "/assets/toc/langmuir-2025-water-self-ions.webp",
  },
  {
    year: "2024",
    journal: "J. Am. Chem. Soc.",
    title: "Hydroxide and Hydronium Ions Modulate the Dynamic Evolution of Nitrogen Nanobubbles in Water",
    publishedOnline: "2024-07-01",
    dateSource: "https://api.crossref.org/works/10.1021/jacs.4c06641",
    authors: "Pengchao Zhang, Changsheng Chen, Muye Feng, Chao Sun*, and Xuefei Xu*",
    details: "Journal of the American Chemical Society 146(28), 19537–19546.",
    doi: "https://doi.org/10.1021/jacs.4c06641",
    pdf: "/papers/jacs-2024-nanobubble-ions.pdf",
    code: "https://github.com/Zhang-pchao/N2BubbleIon",
    toc: "/assets/toc/jacs-2024-nanobubble-ions.webp",
    featured: true,
  },
  {
    year: "2024",
    journal: "J. Chem. Inf. Model.",
    title: "Intramolecular and Water Mediated Tautomerism of Solvated Glycine",
    publishedOnline: "2024-04-15",
    dateSource: "https://api.crossref.org/works/10.1021/acs.jcim.4c00273",
    authors: "Pengchao Zhang, Axel Tosello Gardini, Xuefei Xu*, and Michele Parrinello*",
    details: "Journal of Chemical Information and Modeling 64(9), 3599–3604.",
    doi: "https://doi.org/10.1021/acs.jcim.4c00273",
    pdf: "/papers/jcim-2024-glycine-tautomerism.pdf",
    code: "https://github.com/Zhang-pchao/GlycineTautomerism",
    preprint: { label: "arXiv", href: "https://arxiv.org/abs/2311.05917" },
    toc: "/assets/toc/jcim-2024-glycine-tautomerism.webp",
  },
  {
    year: "2024",
    journal: "ACS Phys. Chem. Au",
    title: "Double-Layer Distribution of Hydronium and Hydroxide Ions in the Air–Water Interface",
    publishedOnline: "2024-04-20",
    dateSource: "https://api.crossref.org/works/10.1021/acsphyschemau.3c00076",
    authors: "Pengchao Zhang, Muye Feng, and Xuefei Xu*",
    details: "ACS Physical Chemistry Au 4(4), 336–346.",
    doi: "https://doi.org/10.1021/acsphyschemau.3c00076",
    pdf: "/papers/acs-phys-chem-au-2024-air-water-ions.pdf",
    code: "https://github.com/Zhang-pchao/DoubleLayerAirWater",
    preprint: {
      label: "ChemRxiv",
      href: "https://chemrxiv.org/doi/full/10.26434/chemrxiv-2023-5l2wf-v2",
    },
    toc: "/assets/toc/acs-phys-chem-au-2024-air-water-ions.webp",
  },
  {
    year: "2022",
    journal: "J. Chem. Theory Comput.",
    title:
      "Identification of Torsional Modes in Complex Molecules Using Redundant Internal Coordinates: The Multistructural Method with Torsional Anharmonicity with a Coupled Torsional Potential and Delocalized Torsions",
    publishedOnline: "2022-11-28",
    dateSource: "https://api.crossref.org/works/10.1021/acs.jctc.2c00952",
    authors: "Wenbo Chen, Pengchao Zhang, Donald G. Truhlar, Jingjing Zheng*, and Xuefei Xu*",
    details: "Journal of Chemical Theory and Computation 18(12), 7671–7682.",
    doi: "https://doi.org/10.1021/acs.jctc.2c00952",
    pdf: "/papers/jctc-2022-torsional-modes.pdf",
    toc: "/assets/toc/jctc-2022-torsional-modes.webp",
  },
  {
    year: "2019",
    journal: "Renew. Energy",
    title:
      "In-Depth Experimental Study of Pyrolysis Characteristics of Raw and Cooking Treated Shrimp Shell Samples",
    publishedOnline: "2019-02-26",
    dateSource: "/papers/renewable-energy-2019-shrimp-shell-pyrolysis.pdf",
    authors:
      "Pengchao Zhang, Hongyun Hu*, Hong Tang, Yanjun Yang, Hong Liu, Qiang Lu, Xiaoqian Li, Nakorn Worasuwannarak, and Hong Yao*",
    details: "Renewable Energy 139, 730–738.",
    doi: "https://doi.org/10.1016/j.renene.2019.02.119",
    pdf: "/papers/renewable-energy-2019-shrimp-shell-pyrolysis.pdf",
    toc: "/assets/toc/renewable-energy-2019-shrimp-shell-pyrolysis.webp",
  },
];

export const patents = [
  {
    title: "Device and Method for Preparing Activated Coke by Pyrolysis of Municipal Solid Waste",
    authors: "Hongyun Hu, Pengchao Zhang, Hong Yao, et al.",
    number: "Chinese invention patent CN107934961B",
    date: "2019-07-19",
  },
  {
    title: "Method and Product for Preparing Rubber Filler by Pyrolysis of Shrimp and Crab Shells",
    authors: "Hongyun Hu, Pengchao Zhang, Kang Xie, et al.",
    number: "Chinese invention patent CN110054912B",
    date: "2020-08-18",
  },
];

export const honors = [
  {
    year: "2025",
    title: "Shuimu Tsinghua Scholar, Tsinghua University",
  },
  {
    year: "2025",
    title: "Outstanding Doctoral Dissertation, Tsinghua University",
  },
  {
    year: "2025",
    title: "Outstanding Ph.D. Graduate, Tsinghua University",
  },
  {
    year: "2024",
    title: "National Scholarship for Doctoral Students, Tsinghua University",
  },
  {
    year: "2020",
    title: "Outstanding Undergraduate Graduate, Huazhong University of Science and Technology",
  },
  {
    year: "2019",
    title: "National Grand Prize, 12th National College Student Energy Conservation and Emission Reduction Competition",
  },
  {
    year: "2019",
    title: "Humanism Award, TECO Green Tech International Contest",
  },
];
