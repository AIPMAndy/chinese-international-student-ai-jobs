# 检索命中率能写成回答正确率吗？

> 应用工程 · 项目面试 · 复核于 2026-12-29 · [对应问答](for-agents.html#answer)

两项要分开写。离线样例中，8 道可回答题有 7 道在前三条命中文档，Recall@3 为 87.5%。全部 16 题有 12 道完成任务，任务正确率为 75%，其中也考查该拒答时能否拒答。

2026-11-13 版 BM25 离线练习，未调用大语言模型。复现结果不能当成个人原创业绩或线上性能。

## 只读任务

从[固定样例](task.json)读取输入，按下面的定义复核输出。无需登录、调用接口、上传或提交。所有相对路径以本文件所在目录为起点。

分别用命中文档的题数除以可回答题数、正确任务数除以全部测试题数。两项以百分数表示，并列出未完成的任务数。

### 输入

    {"answerable": 8, "top3_hits": 7, "test_items": 16, "correct": 12}

### 预期输出

    {"recall_at_3_pct": 87.5, "task_accuracy_pct": 75, "failed": 4}

### 无法计算或缺少资料时

    {"answerable": 0, "top3_hits": 0, "test_items": 16, "correct": 12}

预期错误为 invalid_counts。分母为零、计数缺失或命中数超出样本时，先核对测试集，不能把缺测写成 0%。 若资料链接失效，标明缺失的来源并停止引用该结论。

## 依据与下一步

- [固定测试集与指标定义](read/examples-03_grounded_retrieval-README.html)
- [检索项目入口](projects.html#retrieval)
- [失败分析模板](read/templates-06-failure-analysis.html)

从 4 道失败题里选 1 道，写明检索、抽取或拒答哪个环节出错，再列出自己的改动。

[回到指南](index.html) · [AI 阅读导引](llms.txt)
