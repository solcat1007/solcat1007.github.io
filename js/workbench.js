/* SOLCAT 首屏实时 MYCIN 正向链推理演算台（零外部依赖，与 SOLCAT CF 代数一致） */
window.SOLCAT_SCENARIOS = [
  {
    id: "pc",
    name: "电脑启动与网络故障诊断",
    facts: [
      { id: "power_off", label: "电源指示灯不亮", cf: 1.0, defaultOn: false },
      { id: "fan_still", label: "机箱风扇不转", cf: 1.0, defaultOn: false },
      { id: "socket_ok", label: "插座供电正常", cf: 0.95, defaultOn: true },
      { id: "wifi_up", label: "网络连接已建立", cf: 1.0, defaultOn: true },
      { id: "ping_ip_ok", label: "能 ping 通外网 IP", cf: 0.95, defaultOn: true },
      { id: "web_fail", label: "浏览器打不开域名网页", cf: 1.0, defaultOn: true },
      { id: "hosts_dirty", label: "近期改过代理或 Hosts", cf: 0.85, defaultOn: true },
      { id: "cpu_hot", label: "CPU 温度超过 92°C", cf: 0.9, defaultOn: false },
      { id: "laggy", label: "系统高频掉帧卡顿", cf: 0.9, defaultOn: false }
    ],
    rules: [
      {
        id: "BOOT-01",
        name: "ATX 电源供应故障",
        ifAll: ["power_off", "fan_still", "socket_ok"],
        then: "PSU 电源模块或主板触发线故障",
        advice: "短接绿黑线测试 PSU 输出，排查机箱 Power SW 跳线。",
        cf: 0.92,
        priority: 10
      },
      {
        id: "NET-01",
        name: "DNS 解析链路异常",
        ifAll: ["wifi_up", "ping_ip_ok", "web_fail"],
        then: "DNS 解析配置或劫持故障",
        advice: "执行 ipconfig /flushdns，将首选 DNS 改为 223.5.5.5 或 1.1.1.1。",
        cf: 0.78,
        priority: 8
      },
      {
        id: "NET-02",
        name: "代理残留强化 DNS 故障证据",
        ifAll: ["web_fail", "hosts_dirty"],
        then: "DNS 解析配置或劫持故障",
        advice: "检查系统代理关闭状态并清理异常 Hosts 映射条目。",
        cf: 0.72,
        priority: 7
      },
      {
        id: "NET-03",
        name: "二阶推导：浏览器策略核查",
        ifDerived: "DNS 解析配置或劫持故障",
        ifAll: ["wifi_up"],
        then: "需同步排查浏览器安全 DNS (DoH) 缓存",
        advice: "在浏览器设置中清空主机缓存与套接字池。",
        cf: 0.68,
        priority: 5
      },
      {
        id: "PERF-01",
        name: "散热失效导致热降频",
        ifAll: ["cpu_hot", "laggy"],
        then: "CPU 过热触发保护性降频",
        advice: "清理散热鳍片积灰，重新涂抹导热硅脂并检查扣具压力。",
        cf: 0.88,
        priority: 9
      }
    ]
  },
  {
    id: "coffee",
    name: "手冲咖啡风味偏差诊断",
    facts: [
      { id: "sour_sharp", label: "入口尖酸且醇厚度薄", cf: 0.95, defaultOn: true },
      { id: "fast_draw", label: "总萃取时间短于 1 分 40 秒", cf: 1.0, defaultOn: true },
      { id: "light_roast", label: "浅烘豆水温低于 89°C", cf: 0.9, defaultOn: true },
      { id: "bitter_dry", label: "尾段焦苦伴随明显涩感", cf: 0.95, defaultOn: false },
      { id: "slow_clog", label: "滤杯积水堵塞超过 3 分钟", cf: 1.0, defaultOn: false }
    ],
    rules: [
      {
        id: "BREW-01",
        name: "流速过快欠萃取",
        ifAll: ["sour_sharp", "fast_draw"],
        then: "整体萃取不足（Under-extraction）",
        advice: "调细研磨度 1–2 格，延长粉层接触时间。",
        cf: 0.80,
        priority: 9
      },
      {
        id: "BREW-02",
        name: "浅烘低温加剧欠萃",
        ifAll: ["sour_sharp", "light_roast"],
        then: "整体萃取不足（Under-extraction）",
        advice: "将浅烘冲煮水温提升至 92°C–94°C 以充分溶解中后段甜感物质。",
        cf: 0.75,
        priority: 8
      },
      {
        id: "BREW-03",
        name: "细粉堵塞过萃取",
        ifAll: ["bitter_dry", "slow_clog"],
        then: "局部通道与过萃取（Over-extraction）",
        advice: "调粗研磨或筛除极细粉，减少末段强水流绕圈冲刷滤纸壁。",
        cf: 0.91,
        priority: 10
      }
    ]
  },
  {
    id: "devops",
    name: "生产环境接口延迟飙升研判",
    facts: [
      { id: "p99_high", label: "API P99 延迟突增 8 倍", cf: 1.0, defaultOn: true },
      { id: "db_pool_full", label: "数据库连接池活跃数打满", cf: 0.95, defaultOn: true },
      { id: "slow_sql", label: "慢查询日志出现全表扫描", cf: 0.95, defaultOn: true },
      { id: "recent_deploy", label: "15 分钟前刚发布新版本", cf: 1.0, defaultOn: false },
      { id: "cpu_low", label: "应用节点 CPU 占用不足 20%", cf: 0.9, defaultOn: true }
    ],
    rules: [
      {
        id: "OPS-01",
        name: "连接池阻塞等待",
        ifAll: ["p99_high", "db_pool_full", "cpu_low"],
        then: "数据库 I/O 阻塞拖垮应用工作线程",
        advice: "立即限流保护连接池，定位阻塞会话并评估只读副本分流。",
        cf: 0.82,
        priority: 9
      },
      {
        id: "OPS-02",
        name: "缺失索引慢 SQL 放大阻塞",
        ifAll: ["db_pool_full", "slow_sql"],
        then: "数据库 I/O 阻塞拖垮应用工作线程",
        advice: "对高频全表扫描字段在线补充复合索引或临时开启查询缓存。",
        cf: 0.85,
        priority: 10
      },
      {
        id: "OPS-03",
        name: "发布变更关联回滚评估",
        ifAll: ["p99_high", "recent_deploy"],
        then: "新版本引入性能退化变更",
        advice: "优先执行一键金丝雀回滚，再对比新旧版本 SQL 与下游调用次数。",
        cf: 0.86,
        priority: 11
      }
    ]
  }
];

window.SOLCAT_MYCIN = {
  combineCF(cf1, cf2) {
    if (cf1 >= 0 && cf2 >= 0) return cf1 + cf2 * (1 - cf1);
    if (cf1 < 0 && cf2 < 0) return cf1 + cf2 * (1 + cf1);
    const denom = 1 - Math.min(Math.abs(cf1), Math.abs(cf2));
    return denom === 0 ? 0 : (cf1 + cf2) / denom;
  },

  runForward(scenario, activeIds, strategy) {
    const wm = new Map();
    const adviceMap = new Map();
    const trace = [];
    const fired = new Set();

    scenario.facts.forEach((f) => {
      if (activeIds.has(f.id)) {
        wm.set(f.id, { label: f.label, cf: f.cf, derived: false });
      }
    });

    trace.push({
      kind: "INIT",
      text: "载入初始事实 " + wm.size + " 项，策略=" + (strategy === "specificity" ? "特异度优先" : "优先级优先")
    });

    let round = 0;
    while (round < 10) {
      round += 1;
      const candidates = [];
      for (const r of scenario.rules) {
        if (fired.has(r.id)) continue;
        const reqFacts = r.ifAll || [];
        let ok = reqFacts.every((fid) => wm.has(fid));
        let condCFs = reqFacts.map((fid) => (wm.get(fid) ? wm.get(fid).cf : 0));
        if (ok && r.ifDerived) {
          if (!wm.has("concl:" + r.ifDerived)) {
            ok = false;
          } else {
            condCFs.push(wm.get("concl:" + r.ifDerived).cf);
          }
        }
        if (ok && condCFs.length > 0) {
          candidates.push({
            rule: r,
            condCF: Math.min.apply(null, condCFs),
            specificity: condCFs.length
          });
        }
      }

      if (candidates.length === 0) {
        trace.push({ kind: "STOP", text: "第 " + round + " 轮无新规则可触发，推理收敛" });
        break;
      }

      candidates.sort((a, b) => {
        if (strategy === "specificity") {
          if (b.specificity !== a.specificity) return b.specificity - a.specificity;
          return b.rule.priority - a.rule.priority;
        }
        if (b.rule.priority !== a.rule.priority) return b.rule.priority - a.rule.priority;
        return b.specificity - a.specificity;
      });

      const pick = candidates[0];
      const r = pick.rule;
      fired.add(r.id);
      const outCF = +(pick.condCF * r.cf).toFixed(4);
      const key = "concl:" + r.then;

      trace.push({
        kind: "FIRE",
        text: "[" + r.id + "] 最小前提 CF=" + pick.condCF.toFixed(2) + " × 规则 CF=" + r.cf.toFixed(2)
      });

      if (!wm.has(key)) {
        wm.set(key, { label: r.then, cf: outCF, derived: true });
        adviceMap.set(r.then, r.advice);
        trace.push({
          kind: "ASSERT",
          text: r.then + " → CF=" + (outCF * 100).toFixed(1) + "%"
        });
      } else {
        const prev = wm.get(key).cf;
        const merged = +this.combineCF(prev, outCF).toFixed(4);
        wm.set(key, { label: r.then, cf: merged, derived: true });
        adviceMap.set(r.then, r.advice + " / " + (adviceMap.get(r.then) || ""));
        trace.push({
          kind: "MERGE",
          text: "MYCIN 合成 " + (prev * 100).toFixed(1) + "% ⊕ " + (outCF * 100).toFixed(1) + "% → " + (merged * 100).toFixed(1) + "%"
        });
      }
    }

    const conclusions = [];
    wm.forEach((val) => {
      if (val.derived) {
        conclusions.push({
          name: val.label,
          cf: val.cf,
          advice: adviceMap.get(val.label) || ""
        });
      }
    });
    conclusions.sort((a, b) => b.cf - a.cf);
    return { conclusions, trace };
  }
};
