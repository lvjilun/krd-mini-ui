const buttons = document.querySelectorAll('.switch-btn');
const views = document.querySelectorAll('.design-view');
const toast = document.querySelector('#toast');
const modal = document.querySelector('#prototype-modal');
const modalContent = document.querySelector('#modal-content');
const product = { name: '柔光廓形衬衫', code: 'F-2601', fabric: '真丝混纺', price: '¥ 368', stock: 18 };
let cartCount = 3;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove('show'), 2600);
}

function openModal(content, wide = false) {
  modalContent.innerHTML = content;
  modal.classList.toggle('wide', wide);
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
}

function closeModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
}

const head = (kicker, title, copy = '') => `<span class="tiny-kicker">${kicker}</span><h2 id="modal-title" class="modal-title">${title}</h2>${copy ? `<p class="modal-copy">${copy}</p>` : ''}`;

function orderDetail(source = 'customer') {
  const isAdmin = source === 'admin';
  openModal(`${head('ORDER DETAIL · FL260816-008', '订单详情', isAdmin ? '订单审核通过后，系统将扣减库存并将未付款金额计入客户欠款。' : '订单正在等待公司审核，审核通过后将安排发货。')}<div class="order-detail-top"><div><strong>FL260816-008</strong><span>创建于 2026-08-16 10:24 · ${isAdmin ? '客户：陈女士 / 杭州' : '收货人：李女士'}</span></div><span class="pill pending">待审核</span></div><div class="detail-steps"><div class="step active"><i>01</i><strong>已提交</strong><span>10:24</span></div><div class="step"><i>02</i><strong>公司审核</strong><span>等待处理</span></div><div class="step"><i>03</i><strong>待发货</strong><span>—</span></div><div class="step"><i>04</i><strong>已完成</strong><span>—</span></div></div><div class="order-detail-grid"><div class="detail-section"><div class="detail-section-head"><span>商品明细 · 3 件</span><button class="text-mini">再次购买</button></div><div class="line-item"><div class="line-art art-1"></div><div><strong>柔光廓形衬衫</strong><span>F-2601 · 真丝混纺 · 杏色 / M</span><small>× 2</small></div><b>¥ 736</b></div><div class="line-item"><div class="line-art art-2"></div><div><strong>羊毛双面呢外套</strong><span>F-2608 · 羊毛 90% · 浅灰 / L</span><small>× 1</small></div><b>¥ 1,280</b></div></div><div class="detail-section summary-section"><div class="detail-section-head"><span>金额信息</span></div><div class="summary-line"><span>商品金额</span><b>¥ 2,016</b></div><div class="summary-line"><span>运费</span><b>¥ 0</b></div><div class="summary-line total"><span>订单合计</span><b>¥ 2,016</b></div><div class="summary-line debt"><span>${isAdmin ? '本单计入客户欠款' : '本单待计入欠款'}</span><b>¥ 2,016</b></div></div></div><div class="order-info-grid"><div class="detail-section"><div class="detail-section-head"><span>收货信息</span></div><p class="info-copy"><strong>李女士　138****8621</strong><br />浙江省杭州市上城区 · 四季青服装市场<br />意法轻纺城 2 楼 218 档口</p></div><div class="detail-section"><div class="detail-section-head"><span>库存与操作记录</span></div><div class="audit-line"><span>当前库存校验</span><b class="stock-text">通过 · 可用 18 件</b></div><div class="audit-line"><span>库存扣减</span><b class="muted-text">审核通过后执行</b></div><div class="audit-line"><span>付款状态</span><b class="clay-text">未付款 · 计入欠款</b></div></div></div>${isAdmin ? '<div class="order-actions"><button class="secondary-action" data-confirm-action="已拒绝订单，库存未发生变化">拒绝订单</button><button class="primary-action" data-confirm-action="订单已审核通过，库存已扣减，欠款已更新">审核通过并扣库存 <span>→</span></button></div>' : '<div class="order-actions"><button class="secondary-action" data-confirm-action="已复制订单信息">复制订单信息</button><button class="primary-action" data-confirm-action="已联系客服跟进订单">联系客服 <span>→</span></button></div>'}`, true);
}

function supportCenter() {
  openModal(`${head('SERVICE · ONLINE', '联系客服', '工作日 09:00–18:00 在线，通常会在 5 分钟内回复。')}<div class="support-layout"><aside class="support-list"><div class="support-profile"><div class="profile-avatar">客</div><div><strong>客户服务</strong><span class="online-label">● 在线</span></div></div><div class="support-topic active"><strong>新品与看款权限</strong><span>有什么想了解的可以直接问我</span><i>2</i></div><div class="support-topic"><strong>订单与发货</strong><span>物流、修改、取消订单</span></div><div class="support-topic"><strong>商品咨询</strong><span>面料、库存、尺码建议</span></div></aside><div class="support-chat"><div class="support-chat-head"><div><strong>新品与看款权限</strong><span>客户服务 · 在线</span></div><button class="icon-btn">⋯</button></div><div class="support-messages"><div class="chat-date">今天 10:42</div><div class="support-bubble staff">您好，请问有什么可以帮您？<small>10:42</small></div><div class="support-bubble client">我想申请查看一下 2026 秋冬新款～<small>10:43</small></div><div class="support-bubble staff">好的，您可以点击下方按钮直接提交申请。审核通过后，会开放 5 天查看权限。</div><div class="quick-replies"><button data-open-apply>申请查看新品</button><button data-open-orders>查看我的订单</button><button>咨询商品库存</button></div></div><div class="support-composer"><button>＋</button><input aria-label="输入消息" placeholder="输入消息…" /><button class="emoji">☺</button><button class="send-message" data-send-message>发送</button></div></div></div>`, true);
}

function cartPage() {
  openModal(`${head('CART · 03 ITEMS', '购物车', '确认款式和数量后提交订单，公司审核通过时才会扣减库存。')}<div class="cart-toolbar"><label><input type="checkbox" checked /> 全选</label><span>共 3 件商品</span><button class="text-mini">清空失效商品</button></div><div class="cart-list"><div class="cart-item"><input type="checkbox" checked /><div class="cart-art art-1"></div><div class="cart-item-info"><strong>柔光廓形衬衫</strong><span>F-2601 · 杏色 / M · 真丝混纺</span><small>库存充足 · 可订 18 件</small></div><div class="quantity compact"><button data-cart-quantity="minus">−</button><strong>2</strong><button data-cart-quantity="plus">＋</button></div><b>¥ 736</b></div><div class="cart-item"><input type="checkbox" checked /><div class="cart-art art-2"></div><div class="cart-item-info"><strong>羊毛双面呢外套</strong><span>F-2608 · 浅灰 / L · 羊毛 90%</span><small>库存偏低 · 剩余 6 件</small></div><div class="quantity compact"><button data-cart-quantity="minus">−</button><strong>1</strong><button data-cart-quantity="plus">＋</button></div><b>¥ 1,280</b></div></div><div class="cart-footer"><div><span>商品合计</span><strong>¥ 2,016</strong></div><div><span>审核后可用库存</span><b class="stock-text">订单审核通过时扣减</b></div><button class="primary-action" data-open-checkout>去确认订单 <span>→</span></button></div>`, true);
}

function addressList() {
  openModal(`${head('ADDRESS BOOK · 02', '收货地址', '管理常用地址，下单时选择一个作为本次收货地址。')}<div class="address-list"><div class="address-record default"><div class="address-record-head"><div><strong>李女士　138****8621</strong><span class="address-tag">默认地址</span></div><div><button class="text-mini" data-open-address-form="edit">编辑</button><button class="text-mini danger-text" data-delete-address>删除</button></div></div><p>浙江省杭州市上城区 · 四季青服装市场<br />意法轻纺城 2 楼 218 档口</p><div class="address-record-foot"><span class="default-label">✓ 当前默认</span><button class="text-mini">已是默认地址</button></div></div><div class="address-record"><div class="address-record-head"><div><strong>李女士　138****8621</strong></div><div><button class="text-mini" data-open-address-form="edit">编辑</button><button class="text-mini danger-text" data-delete-address>删除</button></div></div><p>浙江省杭州市拱墅区 · 轻纺城<br />B 区 1038 号档口</p><div class="address-record-foot"><button class="text-mini" data-set-default>设为默认地址</button></div></div></div><button class="primary-action" data-open-address-form="add">＋ 新增收货地址</button>`, false);
}

function addressForm(mode = 'add') {
  const editing = mode === 'edit';
  openModal(`${head(editing ? 'EDIT ADDRESS' : 'NEW ADDRESS', editing ? '修改收货地址' : '新增收货地址', '请填写准确的收货信息，方便公司安排发货。')}<div class="form-grid"><div><label class="field-label">收货人</label><input class="field" value="${editing ? '李女士' : ''}" placeholder="请输入收货人姓名" /></div><div><label class="field-label">联系电话</label><input class="field" value="${editing ? '138****8621' : ''}" placeholder="请输入手机号" /></div><div><label class="field-label">所在地区</label><input class="field" value="${editing ? '浙江省 杭州市 上城区' : ''}" placeholder="省 / 市 / 区" /></div><div><label class="field-label">详细地址</label><input class="field" value="${editing ? '四季青服装市场 意法轻纺城 2 楼 218 档口' : ''}" placeholder="请输入街道、市场、档口" /></div></div><label class="agreement"><input type="checkbox" ${editing ? 'checked' : ''} /> 设为默认收货地址</label><button class="primary-action" data-save-address>保存地址 <span>→</span></button>`, false);
}

function checkoutPage() {
    openModal(`${head('CHECKOUT · REVIEW', '确认订单', '提交后进入公司审核；未付款订单审核通过后将计入客户欠款。')}<div class="checkout-section"><div class="checkout-heading"><span>收货地址</span><button class="text-mini" data-open-addresses>管理地址</button></div><div class="checkout-address-list"><div class="checkout-address-option selected" data-checkout-address><span class="address-radio">✓</span><div><strong>李女士　138****8621</strong><p>浙江省杭州市上城区 · 四季青服装市场<br />意法轻纺城 2 楼 218 档口</p></div><span class="address-tag">默认</span></div><div class="checkout-address-option" data-checkout-address><span class="address-radio">○</span><div><strong>李女士　138****8621</strong><p>浙江省杭州市拱墅区 · 轻纺城<br />B 区 1038 号档口</p></div></div></div></div><div class="checkout-section"><div class="checkout-heading"><span>结算方式</span></div><div class="payment-options"><label class="payment-option selected"><input type="radio" name="payment" checked /><span><strong>直接付款</strong><small>审核通过后在线支付</small></span><i>✓</i></label><label class="payment-option"><input type="radio" name="payment" /><span><strong>先下单后付款</strong><small>审核通过后计入客户欠款</small></span><i>○</i></label></div></div><div class="checkout-section"><div class="checkout-heading"><span>商品清单 · 3 件</span><button class="text-mini">返回购物车</button></div><div class="checkout-item"><span>柔光廓形衬衫 × 2</span><b>¥ 736</b></div><div class="checkout-item"><span>羊毛双面呢外套 × 1</span><b>¥ 1,280</b></div><textarea class="field order-note" rows="2" placeholder="订单备注（选填）：如发货要求、特殊说明"></textarea></div><div class="checkout-summary"><div><span>商品合计</span><b>¥ 2,016</b></div><div><span>运费</span><b>¥ 0</b></div><div class="checkout-total"><span>应付金额</span><strong>¥ 2,016</strong></div><button class="primary-action" data-submit-order>提交订单 <span>→</span></button><p>提交即表示您确认商品、数量和收货信息无误</p></div>`, true);
}

function orderSuccess() {
  openModal(`${head('ORDER SUBMITTED · SUCCESS', '订单已提交', '公司将在审核后为您安排发货；如选择先下单后付款，审核通过后金额将计入欠款。')}<div class="success-mark">✓</div><div class="success-order"><span>订单号</span><strong>FL260816-009</strong><span>订单金额</span><strong>¥ 2,016</strong><span>当前状态</span><b class="pill pending">待公司审核</b></div><div class="success-actions"><button class="secondary-action" data-open-support>联系客服</button><button class="primary-action" data-open-order-detail>查看订单详情 <span>→</span></button></div>`, false);
}

function authModal(type) {
  if (type === 'login') {
    openModal(`${head('WELCOME BACK', '登录 FOLDLINE', '登录后即可查看已授权商品、订单和欠款信息。')}<label class="field-label">手机号</label><input class="field" inputmode="tel" placeholder="请输入注册手机号" /><label class="field-label">验证码</label><div class="code-field"><input class="field" placeholder="6 位验证码" /><button class="text-mini">获取验证码</button></div><button class="primary-action" data-confirm-login>登录并进入目录 <span>→</span></button><p class="auth-foot">首次使用？ <button class="text-mini" data-open-register>注册成为会员</button></p>`);
    return;
  }
  if (type === 'pending') {
    openModal(`${head('APPLICATION RECEIVED', '资料已提交', '公司会在审核完成后通过小程序通知您，请耐心等待。')}<div class="pending-visual"><div class="pending-ring">✓</div><div><strong>预计审核时间 1 个工作日</strong><span>审核通过后，您可以申请查看新品并浏览有库存的旧款。</span></div></div><div class="pending-info"><div><span>当前状态</span><strong>等待公司审核</strong></div><div><span>提交时间</span><strong>2026-08-16 10:46</strong></div></div><button class="secondary-action" data-confirm-action="已复制客服联系方式">有问题？联系客服</button>`);
    return;
  }
  openModal(`${head('JOIN FOLDLINE', '注册成为会员', '填写真实经营信息，审核通过后即可进入产品目录。')}<div class="form-grid"><div><label class="field-label">姓名</label><input class="field" placeholder="请输入姓名" /></div><div><label class="field-label">电话</label><input class="field" placeholder="请输入手机号" /></div><div><label class="field-label">所在城市</label><input class="field" placeholder="例如：杭州" /></div><div><label class="field-label">批发市场名称</label><input class="field" placeholder="例如：四季青" /></div><div><label class="field-label">店铺名称</label><input class="field" placeholder="请输入店铺名称" /></div><div><label class="field-label">收货地址</label><input class="field" placeholder="省 / 市 / 详细地址" /></div></div><label class="agreement"><input type="checkbox" checked /> 我已阅读并同意《用户协议》和《隐私政策》</label><button class="primary-action" data-submit-register>提交注册申请 <span>→</span></button>`);
}

function customerModal(type) {
  if (type === 'apply') {
    openModal(`${head('NEW SEASON · ACCESS REQUEST', '申请查看新品', '公司审核通过后，您将获得本季新品查看权限。权限有效期由公司配置，到期后可再次申请。')}<div class="request-card"><div class="request-thumb art-2"></div><div><strong>2026 秋冬新款</strong><span>共 48 款 · 有效期以审批结果为准</span></div><span class="pill pending">待申请</span></div><label class="field-label">申请备注 <span>选填</span></label><textarea class="field" rows="3" placeholder="告诉我们您感兴趣的品类或补充说明"></textarea><button class="primary-action" data-confirm-action="新品查看申请已提交，等待公司审核">提交申请 <span>→</span></button>`);
  } else if (type === 'detail') {
    openModal(`${head('PRODUCT DETAIL · F-2601', product.name, '轻盈有光泽的真丝混纺面料，宽松廓形，适合春夏多场景搭配。')}<div class="detail-layout"><div class="detail-art art-1"><span>01 / 04</span></div><div class="detail-info"><div class="detail-price">${product.price}</div><div class="detail-line"><span>面料成分</span><strong>${product.fabric}</strong></div><div class="detail-line"><span>库存</span><strong class="stock-text">现货 ${product.stock} 件</strong></div><div class="detail-line"><span>款式</span><strong>宽松廓形 · 长袖</strong></div><div class="detail-line"><span>年份</span><strong>2026 春夏款</strong></div><label class="field-label">订购数量</label><div class="quantity"><button data-quantity="minus">−</button><strong id="quantity-value">1</strong><button data-quantity="plus">＋</button></div><button class="primary-action" data-open-cart>加入购物车 <span>→</span></button><button class="secondary-action" data-confirm-action="已收藏该商品">♡ 收藏</button></div></div>`, true);
  } else if (type === 'catalog') {
    openModal(`${head('CATALOG · 126 ITEMS', '全部商品', '按货号、名称、面料、年份和款式快速查找。')}<div class="filter-bar"><button class="filter-chip active">全部</button><button class="filter-chip">2026 春夏</button><button class="filter-chip">现货</button><button class="filter-chip">真丝</button><button class="search-field" data-open-search>⌕ 搜索商品</button></div><div class="catalog-grid"><div class="catalog-item" data-open-detail><div class="catalog-art art-1"></div><strong>柔光廓形衬衫</strong><span>F-2601 · ¥ 368</span><button class="add-cart-icon" data-add-cart aria-label="加购">＋</button></div><div class="catalog-item" data-open-detail><div class="catalog-art art-2"></div><strong>羊毛双面呢外套</strong><span>F-2608 · ¥ 1,280</span><button class="add-cart-icon" data-add-cart aria-label="加购">＋</button></div><div class="catalog-item" data-open-detail><div class="catalog-art art-3"></div><strong>松弛感针织开衫</strong><span>F-2517 · ¥ 298</span><button class="add-cart-icon" data-add-cart aria-label="加购">＋</button></div><div class="catalog-item" data-open-detail><div class="catalog-art art-4"></div><strong>肌理感半裙</strong><span>F-2604 · ¥ 498</span><button class="add-cart-icon" data-add-cart aria-label="加购">＋</button></div></div>`, true);
  } else if (type === 'searchResults') {
    openModal(`${head('SEARCH · 18 RESULTS', '搜索结果', '为您找到与“真丝”相关的商品。')}<div class="search-result-box"><span>⌕</span><input value="真丝" aria-label="搜索关键词" /><button data-run-search>搜索</button></div><div class="result-toolbar"><span>共 18 件商品</span><div><button class="filter-chip active">综合排序</button><button class="filter-chip">最新上架</button><button class="filter-chip">库存优先</button></div></div><div class="result-list"><div class="result-item" data-open-detail><div class="result-art art-1"></div><div><strong>柔光廓形衬衫</strong><span>F-2601 · 真丝混纺 · 2026 春夏</span><small>现货 18 件</small></div><b>¥ 368</b><button class="add-cart-icon" data-add-cart aria-label="加购">＋</button><button class="text-mini">查看详情</button></div><div class="result-item" data-open-detail><div class="result-art art-4"></div><div><strong>肌理感真丝半裙</strong><span>F-2604 · 桑蚕丝 92% · 2026 春夏</span><small>现货 9 件</small></div><b>¥ 498</b><button class="add-cart-icon" data-add-cart aria-label="加购">＋</button><button class="text-mini">查看详情</button></div><div class="result-item" data-open-detail><div class="result-art art-2"></div><div><strong>真丝拼接针织衫</strong><span>F-2611 · 羊毛真丝 · 2026 秋冬</span><small>库存偏低 · 剩余 4 件</small></div><b>¥ 628</b><button class="add-cart-icon" data-add-cart aria-label="加购">＋</button><button class="text-mini">查看详情</button></div></div>`, true);
  } else {
    const screens = {
      favorites: ['SAVED ITEMS · 08', '我的收藏', '把喜欢的款式留在这里，方便下次快速订货。', '<div class="saved-list"><div class="saved-row"><div class="mini-art art-1"></div><div><strong>柔光廓形衬衫</strong><span>F-2601 · 真丝混纺</span></div><b>¥ 368</b><button class="secondary-action small-action">加入购物车</button></div><div class="saved-row"><div class="mini-art art-2"></div><div><strong>羊毛双面呢外套</strong><span>F-2608 · 羊毛 90%</span></div><b>¥ 1,280</b><button class="secondary-action small-action">加入购物车</button></div></div>'],
      orders: ['ORDERS · 12', '我的订单', '查看订单审核、发货与完成状态。', '<div class="order-list"><div class="order-row" data-open-order-detail><div><strong>FL260816-008</strong><span>3 件商品 · 2026-08-16</span></div><b>¥ 4,860</b><span class="pill pending">待审核</span></div><div class="order-row" data-open-order-detail><div><strong>FL260816-007</strong><span>8 件商品 · 2026-08-16</span></div><b>¥ 12,280</b><span class="pill approved">已审核</span></div><div class="order-row" data-open-order-detail><div><strong>FL260815-006</strong><span>5 件商品 · 2026-08-15</span></div><b>¥ 6,420</b><span class="pill shipping">待发货</span></div></div>'],
      profile: ['ACCOUNT · LI', '我的账户', '账户、订单和收藏都集中在这里，购物车保持独立入口。', '<div class="profile-card"><div class="profile-avatar">李</div><div><strong>李女士</strong><span>杭州 · 四季青市场 · 会员已审核</span></div><span class="pill approved">正常</span></div><div class="profile-menu"><button data-open-orders>我的订单 <span>12 笔　›</span></button><button data-open-favorites>我的收藏 <span>8 款　›</span></button><button data-open-addresses>收货地址 <span>2 个地址　›</span></button><button>新品查看权限 <span class="clay-text">已过期 · 再次申请　›</span></button><button>累计欠款 <span>¥ 18,640　›</span></button><button>联系客服 <span>在线　›</span></button></div>']
    };
    const screen = screens[type];
    openModal(`${head(screen[0], screen[1], screen[2])}${screen[3]}`);
  }
}

function productAdminModal(type) {
  if (type === 'products') {
    openModal(`${head('PRODUCTS · 126 ITEMS', '商品目录', '与 H5 看款页保持一致：商品图片、名称、货号、款式、价格、面料、年份、库存和状态。')}<div class="admin-filter"><button class="primary-mini" data-open-product-form="new">＋ 新建商品</button><button class="filter-chip active">全部商品</button><button class="filter-chip">新品</button><button class="filter-chip">库存预警</button><div class="search-field">⌕ 货号 / 名称 / 面料 / 年份</div></div><div class="admin-product-table"><div class="admin-product-row admin-product-head"><span>商品</span><span>货号 / 分类</span><span>价格</span><span>库存</span><span>状态</span><span>操作</span></div><div class="admin-product-row"><div class="product-cell"><div class="catalog-art art-1"></div><strong>柔光廓形衬衫</strong></div><span>F-2601<br /><small>2026 春夏 · 真丝面料</small></span><b>¥ 368</b><span class="stock-text">18 件</span><span class="pill approved">已上架</span><div><button class="text-mini" data-detail-product>查看</button><button class="text-mini" data-edit-product-row>编辑</button><button class="text-mini danger-text" data-delete-product>删除</button></div></div><div class="admin-product-row"><div class="product-cell"><div class="catalog-art art-2"></div><strong>羊毛双面呢外套</strong></div><span>F-2608<br /><small>2026 秋冬 · 羊毛</small></span><b>¥ 1,280</b><span class="stock-warning">6 件</span><span class="pill pending">新品</span><div><button class="text-mini" data-detail-product>查看</button><button class="text-mini" data-edit-product-row>编辑</button><button class="text-mini danger-text" data-delete-product>删除</button></div></div><div class="admin-product-row"><div class="product-cell"><div class="catalog-art art-3"></div><strong>松弛感针织开衫</strong></div><span>F-2517<br /><small>旧款 · 针织</small></span><b>¥ 298</b><span class="stock-text">28 件</span><span class="pill approved">已上架</span><div><button class="text-mini" data-detail-product>查看</button><button class="text-mini" data-edit-product-row>编辑</button><button class="text-mini danger-text" data-delete-product>删除</button></div></div></div>`, true);
    return;
  }
  if (type === 'categories') {
    openModal(`${head('PRODUCT TAXONOMY · 06 CATEGORIES', '商品分类', '分类会同步到 H5 的看款筛选、搜索结果和商品详情。')}<div class="category-toolbar"><button class="primary-mini" data-open-product-form="category">＋ 新增分类</button><div class="search-field">⌕ 搜索分类</div></div><div class="category-table"><div class="category-row category-head"><span>分类名称</span><span>商品数量</span><span>状态</span><span>操作</span></div><div class="category-row"><div><strong>2026 春夏</strong><small>季节 · 一级分类</small></div><span>68 件</span><span class="pill approved">启用</span><div><button class="text-mini" data-edit-category>编辑</button><button class="text-mini danger-text" data-delete-category>删除</button></div></div><div class="category-row"><div><strong>2026 秋冬</strong><small>季节 · 一级分类</small></div><span>48 件</span><span class="pill approved">启用</span><div><button class="text-mini" data-edit-category>编辑</button><button class="text-mini danger-text" data-delete-category>删除</button></div></div><div class="category-row"><div><strong>真丝面料</strong><small>面料 · 筛选标签</small></div><span>18 件</span><span class="pill approved">启用</span><div><button class="text-mini" data-edit-category>编辑</button><button class="text-mini danger-text" data-delete-category>删除</button></div></div><div class="category-row"><div><strong>针织</strong><small>款式 · 筛选标签</small></div><span>24 件</span><span class="pill pending">停用</span><div><button class="text-mini" data-edit-category>编辑</button><button class="text-mini danger-text" data-delete-category>删除</button></div></div></div><div class="category-note">提示：已有商品使用的分类不能直接删除，需要先迁移商品或停用分类。</div>`, true);
    return;
  }
  if (type === 'category') {
    openModal(`${head('CATEGORY SETTINGS', '新增商品分类', '分类名称会出现在 H5 商品搜索和筛选中。')}<label class="field-label">分类名称</label><input class="field" placeholder="例如：2026 秋冬" /><label class="field-label">分类类型</label><select class="field"><option>季节</option><option>面料</option><option>款式</option><option>年份</option></select><label class="field-label">状态</label><div class="status-switch"><button class="active">启用</button><button>停用</button></div><button class="primary-action" data-save-category>保存分类 <span>→</span></button>`, false);
    return;
  }
  if (type === 'detail') {
    openModal(`${head('PRODUCT DETAIL · F-2601', '柔光廓形衬衫', '详情页内容将同步展示到已授权客户的 H5 商品详情。')}<div class="product-detail-admin"><div class="admin-detail-art art-1"><span>主图 · 1/4</span></div><div class="admin-detail-fields"><div class="admin-field-row"><span>货号</span><strong>F-2601</strong></div><div class="admin-field-row"><span>款式</span><strong>宽松廓形 · 长袖</strong></div><div class="admin-field-row"><span>单价</span><strong>¥ 368</strong></div><div class="admin-field-row"><span>面料成分</span><strong>真丝混纺</strong></div><div class="admin-field-row"><span>年份 / 季节</span><strong>2026 春夏</strong></div><div class="admin-field-row"><span>库存</span><strong class="stock-text">18 件</strong></div><div class="admin-field-row"><span>商品状态</span><span class="pill approved">已上架</span></div></div></div><div class="detail-section"><div class="detail-section-head"><span>H5 展示说明</span></div><p class="info-copy">商品名称、货号、款式、价格、面料、年份和库存将展示在客户商品详情页；新品还需匹配新品查看权限。</p></div><div class="admin-modal-actions"><button class="secondary-action" data-edit-product>编辑商品</button><button class="primary-action" data-confirm-action="商品已下架，历史订单仍保留">下架商品 <span>→</span></button></div>`, true);
    return;
  }
  openModal(`${head(type === 'edit' ? 'EDIT PRODUCT · F-2601' : 'NEW PRODUCT', type === 'edit' ? '编辑商品' : '新增商品', '保存后可同步到 H5 商品目录；商品上架前请确认图片、库存和价格。')}<div class="product-form"><div class="upload-box art-1"><span>＋ 上传产品图</span><small>支持拍照上传 · 建议 1–4 张</small></div><div class="product-form-fields"><label class="field-label">产品名称</label><input class="field" value="${type === 'edit' ? '柔光廓形衬衫' : ''}" placeholder="请输入产品名称" /><div class="form-grid"><div><label class="field-label">货号</label><input class="field" value="${type === 'edit' ? 'F-2601' : ''}" placeholder="F-0000" /></div><div><label class="field-label">款式</label><input class="field" value="${type === 'edit' ? '宽松廓形' : ''}" placeholder="请输入款式" /></div><div><label class="field-label">单价</label><input class="field" value="${type === 'edit' ? '368' : ''}" placeholder="¥ 0.00" /></div><div><label class="field-label">库存</label><input class="field" value="${type === 'edit' ? '18' : ''}" placeholder="请输入库存" /></div><div><label class="field-label">面料成分</label><input class="field" value="${type === 'edit' ? '真丝混纺' : ''}" placeholder="例如：羊毛 90%" /></div><div><label class="field-label">年份 / 季节</label><select class="field"><option>2026 春夏</option><option>2026 秋冬</option></select></div></div><label class="field-label">所属分类</label><select class="field"><option>2026 春夏</option><option>真丝面料</option><option>针织</option></select><label class="field-label">商品状态</label><div class="status-switch"><button class="active">上架</button><button>下架</button></div></div></div><label class="field-label">商品详情页</label><textarea class="field" rows="3" placeholder="请输入面料、版型、工艺和搭配说明"></textarea><button class="primary-action" data-save-product>保存商品 <span>→</span></button>`, true);
}

function customerDetailModal() {
  openModal(`${head('CUSTOMER · LI女士', '客户详情', '查看客户经营信息、订单记录和收货资料。')}<div class="customer-detail-head"><div class="profile-avatar">李</div><div><strong>李女士</strong><span>杭州 · 四季青服装市场 · 会员已审核</span><small>注册于 2026-07-18 · 最近登录 10 分钟前</small></div><span class="pill approved">正常客户</span></div><div class="customer-metrics"><div><span>累计订单</span><strong>12</strong><small>笔</small></div><div><span>累计销售额</span><strong>¥ 86,420</strong></div><div><span>当前欠款</span><strong class="clay-text">¥ 12,860</strong></div><div><span>新品权限</span><strong>已过期</strong></div></div><div class="customer-detail-grid"><div class="detail-section"><div class="detail-section-head"><span>客户资料</span><button class="text-mini">编辑备注</button></div><div class="customer-info-line"><span>姓名</span><b>李女士</b></div><div class="customer-info-line"><span>联系电话</span><b>138****8621</b></div><div class="customer-info-line"><span>所在城市</span><b>浙江省杭州市</b></div><div class="customer-info-line"><span>批发市场</span><b>四季青服装市场</b></div><div class="customer-info-line"><span>店铺名称</span><b>LI SELECT</b></div><div class="customer-info-line"><span>客户备注</span><b>偏好真丝、浅色系</b></div></div><div class="detail-section"><div class="detail-section-head"><span>默认收货地址</span><button class="text-mini">地址管理</button></div><p class="info-copy"><strong>李女士　138****8621</strong><br />浙江省杭州市上城区 · 四季青服装市场<br />意法轻纺城 2 楼 218 档口</p><div class="customer-permission"><span>新品查看权限</span><b class="clay-text">已过期 · 可重新审批</b></div></div></div><div class="detail-section customer-orders"><div class="detail-section-head"><span>最近订单</span><button class="text-mini" data-customer-orders>查看全部</button></div><div class="customer-order-row"><span>FL260816-008</span><span>2026-08-16</span><b>¥ 4,860</b><span class="pill pending">待审核</span></div><div class="customer-order-row"><span>FL260815-006</span><span>2026-08-15</span><b>¥ 6,420</b><span class="pill shipping">未发货</span></div><div class="customer-order-row"><span>FL260810-003</span><span>2026-08-10</span><b>¥ 8,280</b><span class="pill shipped">已发货</span></div></div><div class="admin-modal-actions"><button class="secondary-action" data-confirm-action="已打开客户聊天">联系客服</button><button class="primary-action" data-confirm-action="已为客户重新提交新品权限审批">重新审批新品权限 <span>→</span></button></div>`, true);
}

function adminModal(type) {
  if (type === 'products' || type === 'categories' || type === 'category' || type === 'editProduct' || type === 'newProduct' || type === 'detailProduct') {
    if (type === 'editProduct') return productAdminModal('edit');
    if (type === 'newProduct') return productAdminModal('new');
    if (type === 'detailProduct') return productAdminModal('detail');
    return productAdminModal(type);
  }
  const screens = {
    orders: ['ORDER REVIEW · 12 PENDING', '订单审核', '审核通过后系统将按订单数量扣减库存；未付款订单自动计入客户欠款。', '<div class="admin-filter order-status-filter"><button class="filter-chip active">待审核 12</button><button class="filter-chip">已审核 24</button><button class="filter-chip">已拒绝 3</button><button class="filter-chip">已通过 21</button><button class="filter-chip">未发货 8</button><button class="filter-chip">已发货 46</button><div class="search-field">⌕ 搜索客户 / 订单号</div></div><div class="admin-order-list"><div class="admin-order"><div><strong>FL260816-008</strong><span>陈女士 · 杭州 · 3 件商品</span></div><div><b>¥ 4,860</b><small>未付款 · 将计入欠款</small></div><span class="pill pending">待审核</span><button class="primary-mini" data-confirm-action="订单已审核通过，库存已扣减">审核通过</button><button class="text-mini" data-open-order-detail>查看详情</button></div><div class="admin-order"><div><strong>FL260816-004</strong><span>赵女士 · 广州 · 6 件商品</span></div><div><b>¥ 8,920</b><small>已付款</small></div><span class="pill approved">已通过</span><button class="primary-mini" data-confirm-action="订单已标记为已发货">标记发货</button><button class="text-mini" data-open-order-detail>查看详情</button></div><div class="admin-order"><div><strong>FL260815-006</strong><span>周女士 · 成都 · 5 件商品</span></div><div><b>¥ 6,420</b><small>已审核 · 等待发货</small></div><span class="pill shipping">未发货</span><button class="primary-mini" data-confirm-action="订单已标记为已发货">标记发货</button><button class="text-mini" data-open-order-detail>查看详情</button></div><div class="admin-order"><div><strong>FL260814-002</strong><span>王先生 · 石家庄 · 2 件商品</span></div><div><b>¥ 2,680</b><small>库存不足</small></div><span class="pill rejected">已拒绝</span><button class="text-mini" data-open-order-detail>查看原因</button></div></div>'],
    customers: ['CUSTOMERS · 1,286 MEMBERS', '客户管理', '审核客户、查看地区分布与经营关系。', '<div class="admin-filter"><button class="filter-chip active">全部客户</button><button class="filter-chip">待审核 8</button><button class="filter-chip">杭州</button><button class="filter-chip">石家庄</button><div class="search-field">⌕ 姓名 / 店铺 / 手机号</div></div><table class="full-table"><thead><tr><th>客户</th><th>地区 / 市场</th><th>累计销售</th><th>欠款</th><th>状态</th><th>操作</th></tr></thead><tbody><tr><td><span class="table-avatar">陈</span>陈女士</td><td>杭州 · 四季青</td><td>¥ 86,420</td><td>¥ 12,860</td><td><span class="pill approved">正常</span></td><td><button class="text-mini" data-customer-detail>查看详情</button></td></tr><tr><td><span class="table-avatar peach">王</span>王先生</td><td>石家庄 · 南三条</td><td>¥ 54,280</td><td>¥ 0</td><td><span class="pill approved">正常</span></td><td><button class="text-mini" data-customer-detail>查看详情</button></td></tr><tr><td><span class="table-avatar sage">周</span>周女士</td><td>成都 · 荷花池</td><td>¥ 42,680</td><td>¥ 6,420</td><td><span class="pill pending">待审核</span></td><td><button class="primary-mini" data-confirm-action="客户已审核通过">审核</button></td></tr></tbody></table>'],
    products: ['PRODUCTS · 126 ITEMS', '商品目录', '维护商品、库存、图片和上架状态。', '<div class="admin-filter"><button class="primary-mini" data-confirm-action="已打开新建商品表单">＋ 新建商品</button><button class="filter-chip active">全部</button><button class="filter-chip">新品</button><button class="filter-chip">库存预警</button><div class="search-field">⌕ 货号 / 名称 / 面料</div></div><div class="admin-product-list"><div class="admin-product"><div class="catalog-art art-1"></div><div><strong>柔光廓形衬衫</strong><span>F-2601 · 真丝混纺 · 2026 春夏</span></div><b>库存 18</b><span class="pill approved">已上架</span><button class="text-mini">编辑</button></div><div class="admin-product"><div class="catalog-art art-2"></div><div><strong>羊毛双面呢外套</strong><span>F-2608 · 羊毛 90% · 2026 秋冬</span></div><b>库存 6</b><span class="pill pending">新品</span><button class="text-mini">编辑</button></div></div>'],
    access: ['ACCESS REQUESTS · 06 PENDING', '新品权限审批', '设置新品查看有效期，权限到期后客户可重复申请。', '<div class="access-summary"><div><span>待审批</span><strong>06</strong></div><div><span>本周通过</span><strong>28</strong></div><div><span>平均有效期</span><strong>5 天</strong></div></div><div class="access-list"><div class="access-row"><div class="access-avatar">陈</div><div><strong>陈女士 · 杭州</strong><span>申请查看：2026 秋冬新款 · 申请于 10 分钟前</span></div><select class="duration-select"><option>5 天</option><option>2 天</option><option>7 天</option></select><button class="primary-mini" data-confirm-action="权限已通过，已生效 5 天">通过</button><button class="text-mini">拒绝</button></div><div class="access-row"><div class="access-avatar peach-bg">周</div><div><strong>周女士 · 成都</strong><span>申请查看：2026 秋冬新款 · 申请于 42 分钟前</span></div><select class="duration-select"><option>7 天</option><option>2 天</option><option>5 天</option></select><button class="primary-mini" data-confirm-action="权限已通过，已生效 7 天">通过</button><button class="text-mini">拒绝</button></div></div>'],
    messages: ['MESSAGES · 03 UNREAD', '消息中心', '与客户沟通、发送公告和查看已读状态。', '<div class="message-layout"><div class="conversation-list"><div class="conversation active"><span class="conversation-avatar">陈</span><div><strong>陈女士</strong><span>想看一下秋冬新款～</span></div><i>10:42</i></div><div class="conversation"><span class="conversation-avatar peach-bg">周</span><div><strong>周女士</strong><span>F-2517 还有库存吗？</span></div><i>昨天</i></div><div class="conversation"><span class="conversation-avatar sage-bg">王</span><div><strong>王先生</strong><span>已收到，谢谢</span></div><i>周五</i></div></div><div class="chat-box"><div class="chat-head"><strong>陈女士 · 杭州</strong><span class="online-label">● 在线</span></div><div class="chat-body"><div class="bubble client">你好，想申请查看一下秋冬新款～</div><div class="bubble staff">好的，已为您提交申请，审核通过后就可以看到了。</div><div class="bubble client">好的，谢谢！</div></div><div class="chat-input">输入消息… <button class="primary-mini" data-confirm-action="消息已发送">发送</button></div></div></div>']
  };
  const screen = screens[type];
  openModal(`${head(screen[0], screen[1], screen[2])}${screen[3]}`, true);
}

function setMode(view) {
  buttons.forEach((item) => item.classList.toggle('active', item.dataset.view === view));
  views.forEach((item) => item.classList.toggle('active-view', item.id === `${view}-view`));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

buttons.forEach((button) => button.addEventListener('click', () => setMode(button.dataset.view)));
document.querySelectorAll('[data-close-modal]').forEach((item) => item.addEventListener('click', closeModal));
document.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeModal(); });
document.querySelector('[data-action="apply"]').addEventListener('click', () => customerModal('apply'));
document.querySelector('[data-open-register]').addEventListener('click', () => authModal('register'));
document.querySelector('[data-open-login]').addEventListener('click', () => authModal('login'));
document.querySelectorAll('.product-card, .stock-row').forEach((item) => item.addEventListener('click', () => customerModal('detail')));
document.querySelector('.cart-trigger').addEventListener('click', () => cartPage());
document.querySelector('.mobile-header .avatar').addEventListener('dblclick', () => supportCenter());
document.querySelectorAll('.mobile-nav a').forEach((item) => item.addEventListener('click', () => {
  const label = item.querySelector('span')?.textContent;
  if (label === '看款') customerModal('catalog');
  if (label === '购物车') cartPage();
  if (label === '消息') supportCenter();
  if (label === '我的') customerModal('profile');
  if (label === '首页') showToast('已回到首页');
}));
document.querySelector('.mobile-header .avatar').addEventListener('click', () => customerModal('profile'));
document.querySelectorAll('.text-btn').forEach((item) => item.addEventListener('click', () => customerModal('catalog')));

const adminNav = {'经营概览': null, '订单审核': 'orders', '客户管理': 'customers', '商品目录': 'products', '商品分类': 'categories', '新品权限': 'access', '消息中心': 'messages'};
document.querySelectorAll('.admin-sidebar a').forEach((item) => item.addEventListener('click', (event) => {
  event.preventDefault();
  const label = item.querySelector('span')?.textContent?.trim();
  if (adminNav[label]) adminModal(adminNav[label]);
  else if (label === '经营概览') showToast('当前已在经营概览');
  else if (label === '设置') showToast('设置中心将在下一版开放');
}));
document.querySelectorAll('.quick-card').forEach((item) => item.addEventListener('click', () => {
  const title = item.querySelector('strong')?.textContent;
  if (title.includes('审核新品')) adminModal('access');
  else if (title.includes('客户消息')) adminModal('messages');
  else showToast('已打开拍照上新入口');
}));
document.querySelectorAll('tbody tr').forEach((row) => row.addEventListener('click', () => adminModal('orders')));

document.addEventListener('click', (event) => {
  const confirm = event.target.closest('[data-confirm-action]');
  if (confirm) { showToast(confirm.dataset.confirmAction); closeModal(); return; }
  const detail = event.target.closest('[data-open-detail]');
  const addCart = event.target.closest('[data-add-cart]');
  if (addCart) {
    cartCount += 1;
    document.querySelectorAll('.cart-trigger b,.nav-cart b').forEach((badge) => { badge.textContent = cartCount; });
    const plus = document.createElement('span');
    plus.className = 'cart-plus-one';
    plus.textContent = '+1';
    addCart.appendChild(plus);
    window.setTimeout(() => plus.remove(), 700);
    addCart.classList.remove('cart-added');
    void addCart.offsetWidth;
    addCart.classList.add('cart-added');
    showToast(`已加入购物车 · 共 ${cartCount} 件`);
    return;
  }
  if (detail) customerModal('detail');
  const order = event.target.closest('[data-open-order-detail]');
  if (order) orderDetail(document.querySelector('#admin-view').classList.contains('active-view') ? 'admin' : 'customer');
  if (event.target.closest('[data-open-cart]')) cartPage();
  if (event.target.closest('[data-open-checkout]')) checkoutPage();
  if (event.target.closest('[data-submit-order]')) orderSuccess();
  if (event.target.closest('[data-open-support]')) supportCenter();
  if (event.target.closest('[data-open-register]')) authModal('register');
  if (event.target.closest('[data-open-login]')) authModal('login');
  if (event.target.closest('[data-submit-register]')) authModal('pending');
  if (event.target.closest('[data-confirm-login]')) { closeModal(); setMode('customer'); showToast('登录成功，欢迎回来'); }
  if (event.target.closest('[data-open-apply]')) customerModal('apply');
  if (event.target.closest('[data-open-orders]')) customerModal('orders');
  if (event.target.closest('[data-open-favorites]')) customerModal('favorites');
  if (event.target.closest('[data-open-addresses]')) addressList();
  const checkoutAddress = event.target.closest('[data-checkout-address]');
  if (checkoutAddress) {
    document.querySelectorAll('[data-checkout-address]').forEach((item) => {
      item.classList.toggle('selected', item === checkoutAddress);
      const radio = item.querySelector('.address-radio');
      if (radio) radio.textContent = item === checkoutAddress ? '✓' : '○';
    });
  }
  if (event.target.closest('[data-open-address-form]')) addressForm(event.target.closest('[data-open-address-form]').dataset.openAddressForm);
  if (event.target.closest('[data-open-search]')) customerModal('searchResults');
  if (event.target.closest('[data-run-search]')) showToast('搜索结果已更新');
  if (event.target.closest('[data-save-address]')) { showToast('收货地址已保存'); addressList(); }
  if (event.target.closest('[data-delete-address]')) { showToast('收货地址已删除'); addressList(); }
  if (event.target.closest('[data-set-default]')) { showToast('已设为默认收货地址'); addressList(); }
  if (event.target.closest('[data-open-product-form]')) productAdminModal(event.target.closest('[data-open-product-form]').dataset.openProductForm === 'category' ? 'category' : 'new');
  if (event.target.closest('[data-detail-product]')) productAdminModal('detail');
  if (event.target.closest('[data-edit-product-row]')) productAdminModal('edit');
  if (event.target.closest('[data-delete-product]')) { showToast('商品已删除，历史订单仍保留'); productAdminModal('products'); }
  if (event.target.closest('[data-edit-category]')) productAdminModal('category');
  if (event.target.closest('[data-delete-category]')) { showToast('分类已停用，已关联商品不受影响'); productAdminModal('categories'); }
  if (event.target.closest('[data-save-product]')) { showToast('商品已保存并同步到 H5'); productAdminModal('products'); }
  if (event.target.closest('[data-save-category]')) { showToast('商品分类已保存'); productAdminModal('categories'); }
  if (event.target.closest('[data-edit-product]')) productAdminModal('edit');
  if (event.target.closest('[data-customer-detail]')) customerDetailModal();
  if (event.target.closest('.order-status-filter .filter-chip')) {
    const group = event.target.closest('.order-status-filter');
    group.querySelectorAll('.filter-chip').forEach((item) => item.classList.toggle('active', item === event.target.closest('.filter-chip')));
    showToast(`已筛选：${event.target.closest('.filter-chip').textContent.trim()}`);
  }
  if (event.target.closest('[data-send-message]')) showToast('消息已发送');
  const profileButton = event.target.closest('.profile-menu button');
  if (profileButton && profileButton.textContent.includes('联系客服')) supportCenter();
  const cartQuantity = event.target.closest('[data-cart-quantity]');
  if (cartQuantity) showToast(cartQuantity.dataset.cartQuantity === 'plus' ? '商品数量已增加' : '商品数量已减少');
  const quantity = event.target.closest('[data-quantity]');
  if (quantity) {
    const value = document.querySelector('#quantity-value');
    const next = Math.max(1, Number(value.textContent) + (quantity.dataset.quantity === 'plus' ? 1 : -1));
    value.textContent = next;
  }
});
