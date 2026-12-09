window.CROSSCHECK_SAMPLE = {
  "version": "2026-12-07",
  "tasks": [
    {
      "slug": "coach-review",
      "name": "五路复盘",
      "clock": "轩染基准视角 / 发放后的官播音轨",
      "total": 5,
      "units": [
        {
          "id": "coach-review-yinuo",
          "title": "一诺借兵线回复",
          "type": "解说节点",
          "priority": false,
          "source": "structured-av.json · nodes/yinuo",
          "focus": "从兵线出现前的伤害描述至借兵线回复及「百分之一」。",
          "media": [
            {
              "id": "coach-review-yinuo-speech",
              "kind": "audio",
              "label": "官播解说原声",
              "src": "media/coach-review-yinuo-speech.wav",
              "origin": 818,
              "offset": 0,
              "sourceName": "commentary.m4a",
              "focus": [
                822.8,
                828
              ],
              "end": 832
            },
            {
              "id": "coach-review-yinuo-action",
              "kind": "video",
              "label": "一诺视角 · 实际操作",
              "src": "media/coach-review-yinuo-action.mp4",
              "origin": 816,
              "offset": -0.3,
              "sourceName": "yinuo.mp4",
              "focus": [
                819,
                826.838
              ],
              "end": 831
            }
          ],
          "note": "既有听辨边界范围（起点 / 终点） 822.7–823.1 / 827.7–828.3 秒",
          "fields": [
            {
              "id": "speech-start",
              "label": "解说起点",
              "kind": "time",
              "value": 822.8,
              "player": "coach-review-yinuo-speech",
              "question": "首个属于该节点的话语从何时开始？"
            },
            {
              "id": "speech-end",
              "label": "解说终点",
              "kind": "time",
              "value": 828,
              "player": "coach-review-yinuo-speech",
              "question": "该节点完整语义在何时结束？"
            },
            {
              "id": "player",
              "label": "亮框对象",
              "value": "一诺",
              "question": "解说指向的选手是否正确？"
            },
            {
              "id": "statement",
              "label": "解说事实",
              "value": "一诺的艾琳残血，通过兵线回复并存活；不要求把解说的“百分之一”解释为经过测算的精确生命比例。",
              "question": "听到的具体语义与现有事实是否一致？"
            },
            {
              "id": "action",
              "label": "画面操作及时间范围",
              "kind": "range",
              "value": [
                819,
                826.838
              ],
              "player": "coach-review-yinuo-action",
              "question": "该视角在这段范围内能否看到与解说对应的实际操作？"
            }
          ]
        }
      ]
    },
    {
      "slug": "mid-duel",
      "name": "双中单",
      "clock": "长生基准视角 / 发放后的官播音轨",
      "total": 4,
      "units": [
        {
          "id": "mid-duel-changsheng-protect",
          "title": "长生保护一诺",
          "type": "解说节点",
          "priority": true,
          "source": "structured-av.json · nodes/changsheng-protect",
          "focus": "重点听叠声中的首个相关喊名「又是长生」，确认后续完整因果点评。",
          "media": [
            {
              "id": "mid-duel-changsheng-protect-speech",
              "kind": "audio",
              "label": "官播解说原声",
              "src": "media/mid-duel-changsheng-protect-speech.wav",
              "origin": 706,
              "offset": 0,
              "sourceName": "commentary.m4a",
              "focus": [
                710,
                716
              ],
              "end": 720
            },
            {
              "id": "mid-duel-changsheng-protect-action",
              "kind": "video",
              "label": "长生视角 · 实际操作",
              "src": "media/mid-duel-changsheng-protect-action.mp4",
              "origin": 703,
              "offset": 0,
              "sourceName": "changsheng.mp4",
              "focus": [
                706,
                714
              ],
              "end": 717
            }
          ],
          "note": "既有听辨边界范围（起点 / 终点） 709.9–710.3 / 715.7–716.2 秒",
          "fields": [
            {
              "id": "speech-start",
              "label": "解说起点",
              "kind": "time",
              "value": 710,
              "player": "mid-duel-changsheng-protect-speech",
              "question": "首个属于该节点的话语从何时开始？"
            },
            {
              "id": "speech-end",
              "label": "解说终点",
              "kind": "time",
              "value": 716,
              "player": "mid-duel-changsheng-protect-speech",
              "question": "该节点完整语义在何时结束？"
            },
            {
              "id": "player",
              "label": "亮框对象",
              "value": "长生",
              "question": "解说指向的选手是否正确？"
            },
            {
              "id": "statement",
              "label": "解说事实",
              "value": "长生的冰冻保护一诺，解说强调“又是长生／如果没有长生，一诺现在已经没了”。不要求把反事实点评变成可测算伤害或血量。",
              "question": "听到的具体语义与现有事实是否一致？"
            },
            {
              "id": "action",
              "label": "画面操作及时间范围",
              "kind": "range",
              "value": [
                706,
                714
              ],
              "player": "mid-duel-changsheng-protect-action",
              "question": "该视角在这段范围内能否看到与解说对应的实际操作？"
            }
          ]
        }
      ]
    },
    {
      "slug": "assembly-manual",
      "name": "装配手册",
      "clock": "recording.mp4 原片时码",
      "total": 11,
      "units": [
        {
          "id": "assembly-manual-Q04-T05",
          "title": "Q04 · 取扳手、插入、紧固",
          "type": "装配核对",
          "priority": false,
          "source": "HoloAssist · z057-june-28-22-rashult_assemble",
          "focus": "核对这一次改用扳手的指导和实际响应。",
          "media": [
            {
              "id": "assembly-manual-Q04-T05-recording",
              "kind": "video",
              "label": "装配原片 · 声画",
              "src": "media/assembly-manual-Q04-T05-recording.mp4",
              "origin": 502,
              "offset": 0,
              "sourceName": "recording.mp4",
              "focus": [
                508.406,
                513.716
              ],
              "end": 520
            }
          ],
          "question": {
            "id": "Q04",
            "title": "紧固问题的区别",
            "text": "比较侧部连接、首个托盘固定和指导者要求改用工具这几处紧固相关过程。它们的问题是否相同？分别指出操作对象、具体问题、纠正依据与后续可见处理，并区分能关联口头指导的情况与操作者自行调整的情况。"
          },
          "evidence": {
            "246": {
              "modality": "语音",
              "range": [
                506.182,
                508.565
              ],
              "player": "assembly-manual-Q04-T05-recording",
              "attributes": [
                [
                  "原转录",
                  "Please use the wrench to tighten them out."
                ],
                [
                  "这句针对的事件",
                  "#247"
                ]
              ]
            },
            "247": {
              "modality": "画面",
              "range": [
                505.953,
                508.341
              ],
              "player": "assembly-manual-Q04-T05-recording",
              "attributes": [
                [
                  "动作",
                  "approach"
                ],
                [
                  "对象",
                  "bolt"
                ],
                [
                  "动作判定",
                  "Wrong Action, corrected by instructor verbally"
                ],
                [
                  "纠错说明",
                  "The student has to use the wrench to tighten the tray."
                ],
                [
                  "对应纠正事件",
                  "#246"
                ]
              ]
            },
            "248": {
              "modality": "画面",
              "range": [
                508.406,
                509.9
              ],
              "player": "assembly-manual-Q04-T05-recording",
              "attributes": [
                [
                  "动作",
                  "grab"
                ],
                [
                  "对象",
                  "hexagonal_wrench"
                ],
                [
                  "动作判定",
                  "Correct Action"
                ]
              ]
            },
            "249": {
              "modality": "画面",
              "range": [
                509.984,
                511.466
              ],
              "player": "assembly-manual-Q04-T05-recording",
              "attributes": [
                [
                  "动作",
                  "insert"
                ],
                [
                  "对象",
                  "hexagonal_wrench"
                ],
                [
                  "动作判定",
                  "Correct Action"
                ]
              ]
            },
            "250": {
              "modality": "画面",
              "range": [
                511.476,
                513.716
              ],
              "player": "assembly-manual-Q04-T05-recording",
              "attributes": [
                [
                  "动作",
                  "screw"
                ],
                [
                  "对象",
                  "hex_nut"
                ],
                [
                  "动作判定",
                  "Correct Action"
                ]
              ]
            }
          },
          "fields": [
            {
              "id": "Q04-T05-range",
              "label": "Q04-T05 · 时间区间",
              "kind": "range",
              "value": [
                508.406,
                513.716
              ],
              "player": "assembly-manual-Q04-T05-recording",
              "question": "该事件的起止边界是否覆盖实际可见动作？",
              "evidence": [
                248,
                249,
                250
              ],
              "alternates": []
            },
            {
              "id": "Q04-T05-248",
              "label": "子动作 #248",
              "kind": "range",
              "value": [
                508.406,
                509.9
              ],
              "player": "assembly-manual-Q04-T05-recording",
              "question": "核对这个子动作的起止边界。",
              "evidence": [
                248
              ]
            },
            {
              "id": "Q04-T05-249",
              "label": "子动作 #249",
              "kind": "range",
              "value": [
                509.984,
                511.466
              ],
              "player": "assembly-manual-Q04-T05-recording",
              "question": "核对这个子动作的起止边界。",
              "evidence": [
                249
              ]
            },
            {
              "id": "Q04-T05-250",
              "label": "子动作 #250",
              "kind": "range",
              "value": [
                511.476,
                513.716
              ],
              "player": "assembly-manual-Q04-T05-recording",
              "question": "核对这个子动作的起止边界。",
              "evidence": [
                250
              ]
            },
            {
              "id": "Q04-T05-meaning",
              "label": "Q04-T05 · 事件内容",
              "value": "扳手要求之后拿取扳手，将工具放入连接处并开始紧固，作为同一连续工具响应。",
              "question": "实际声画是否支持该事件描述及对象？",
              "evidence": [
                247,
                246,
                248,
                249,
                250
              ]
            },
            {
              "id": "Q04-F3",
              "label": "Q04-F3 · 关联事实",
              "value": "另一处紧固指导明确要求使用扳手。",
              "question": "对照下方各片段，判断原片是否支持这个事实。",
              "evidence": [
                247,
                246
              ]
            }
          ]
        },
        {
          "id": "assembly-manual-Q10-source-gap",
          "title": "Q10 · 推入方向、换件与到位",
          "type": "补审",
          "priority": false,
          "source": "HoloAssist · z057-june-28-22-rashult_assemble",
          "focus": "原转录写的是推到尽可能深处，后段原动作标注是拿托盘和装配。请核对表述和评分所需的完成程度。",
          "media": [
            {
              "id": "assembly-manual-Q10-source-gap-recording",
              "kind": "video",
              "label": "装配原片 · 声画",
              "src": "media/assembly-manual-Q10-source-gap-recording.mp4",
              "origin": 736,
              "offset": 0,
              "sourceName": "recording.mp4",
              "focus": [
                738.829,
                757.487
              ],
              "end": 764
            }
          ],
          "question": {
            "id": "Q10",
            "title": "重复指导时正在做什么",
            "text": "剩余托盘安装阶段，一条指导被重复。请定位前次要求、重复要求及各自对应的动作，说明重复提醒时操作者手中实际是什么，随后如何响应。录像能支持哪些执行结论，哪些还不能认定完成？"
          },
          "evidence": {
            "374": {
              "modality": "语音",
              "range": [
                738.829,
                744.341
              ],
              "player": "assembly-manual-Q10-source-gap-recording",
              "attributes": [
                [
                  "原转录",
                  "And then put both shelves in the cabinet."
                ]
              ]
            },
            "380": {
              "modality": "语音",
              "range": [
                745.829,
                747.271
              ],
              "player": "assembly-manual-Q10-source-gap-recording",
              "attributes": [
                [
                  "原转录",
                  "As deep as they go."
                ]
              ]
            },
            "381": {
              "modality": "语音",
              "range": [
                749.4,
                751.559
              ],
              "player": "assembly-manual-Q10-source-gap-recording",
              "attributes": [
                [
                  "原转录",
                  "Put both shelves in the cabinet."
                ],
                [
                  "这句针对的事件",
                  "#558"
                ]
              ]
            },
            "382": {
              "modality": "画面",
              "range": [
                750.707,
                751.707
              ],
              "player": "assembly-manual-Q10-source-gap-recording",
              "attributes": [
                [
                  "动作",
                  "grab"
                ],
                [
                  "对象",
                  "grid_tray"
                ],
                [
                  "动作判定",
                  "Correct Action"
                ]
              ]
            },
            "383": {
              "modality": "画面",
              "range": [
                751.769,
                757.487
              ],
              "player": "assembly-manual-Q10-source-gap-recording",
              "attributes": [
                [
                  "动作",
                  "assemble"
                ],
                [
                  "对象",
                  "grid_tray"
                ],
                [
                  "动作判定",
                  "Correct Action"
                ],
                [
                  "纠错说明",
                  "approach"
                ]
              ]
            },
            "385": {
              "modality": "画面",
              "range": [
                758.661,
                762.369
              ],
              "player": "assembly-manual-Q10-source-gap-recording",
              "attributes": [
                [
                  "动作",
                  "align"
                ],
                [
                  "对象",
                  "grid_tray"
                ],
                [
                  "动作判定",
                  "Correct Action"
                ]
              ]
            },
            "558": {
              "modality": "画面",
              "range": [
                748.379,
                750.674
              ],
              "player": "assembly-manual-Q10-source-gap-recording",
              "attributes": [
                [
                  "动作",
                  "hold"
                ],
                [
                  "对象",
                  "bracket"
                ],
                [
                  "动作判定",
                  "Wrong Action, corrected by instructor verbally"
                ],
                [
                  "纠错说明",
                  "The student should put both shelves in the cabinet."
                ],
                [
                  "对应纠正事件",
                  "#381"
                ]
              ]
            },
            "714": {
              "modality": "画面",
              "range": [
                744.86,
                748.227
              ],
              "player": "assembly-manual-Q10-source-gap-recording",
              "attributes": [
                [
                  "动作",
                  "assemble"
                ],
                [
                  "对象",
                  "grid_tray"
                ],
                [
                  "动作判定",
                  "Correct Action"
                ]
              ]
            }
          },
          "fields": [
            {
              "id": "Q10-F2-review",
              "label": "Q10-F2 · 「放到底」的含义",
              "value": "「放到底」可作为沿插入方向推到尽可能深处的等价表述。",
              "question": "听原句并看推进方向。现有答案允许「放到底」，这个措辞是否足以表达该要求？",
              "evidence": [
                374,
                380,
                714
              ]
            },
            {
              "id": "Q10-T05-review",
              "label": "Q10-T05、Q10-F4 · 换件和开始放入",
              "kind": "range",
              "value": [
                750.707,
                757.487
              ],
              "question": "区间是否覆盖从手持支架到改拿托盘并开始放入的一次连续响应？若只有拿取或接近，请在说明里指出。",
              "evidence": [
                558,
                381,
                382,
                383
              ],
              "player": "assembly-manual-Q10-source-gap-recording"
            },
            {
              "id": "M08-05-review",
              "label": "M08-05 · 两只托盘是否均到位",
              "value": "这段至少有一次取盘或放盘尝试。两只托盘是否都已到位，需要独立画面支持。",
              "question": "结合提醒前后的原片，能否确认两只托盘都到位？若能，请记下分别显示哪只托盘以及对应秒数。",
              "evidence": [
                374,
                714,
                381,
                382,
                383,
                385
              ]
            }
          ]
        }
      ]
    },
    {
      "slug": "drum-av-repair",
      "name": "架子鼓修复",
      "clock": "题目视频时码",
      "total": 50,
      "units": [
        {
          "id": "drum-av-repair-E1_C02",
          "group": "E1",
          "title": "E1_C02 · 3.770 秒",
          "type": "击打听辨",
          "source": "event_checklist_50.json · E1_C02",
          "focus": "中央军鼓+底鼓主拍",
          "media": [
            {
              "id": "drum-av-repair-E1_C02",
              "kind": "audio",
              "label": "±80 ms 标注区间",
              "src": "media/drum-av-repair-E1_C02.wav",
              "origin": 3.69,
              "offset": 0,
              "sourceName": "参考原声",
              "focus": [
                3.69,
                3.85
              ],
              "end": 3.85,
              "windowOnly": true
            }
          ],
          "fields": [
            {
              "id": "audible-onset",
              "kind": "listening",
              "label": "区间内是否听到起音",
              "value": [
                3.69,
                3.85
              ],
              "statusLabels": {
                "pass": "听到",
                "revise": "未听到",
                "unsure": "不确定"
              }
            }
          ]
        },
        {
          "id": "drum-av-repair-E1_C06",
          "group": "E1",
          "title": "E1_C06 · 4.790 秒",
          "type": "击打听辨",
          "source": "event_checklist_50.json · E1_C06",
          "focus": "第4次右棒军鼓重拍+右镲",
          "media": [
            {
              "id": "drum-av-repair-E1_C06",
              "kind": "audio",
              "label": "±80 ms 标注区间",
              "src": "media/drum-av-repair-E1_C06.wav",
              "origin": 4.71,
              "offset": 0,
              "sourceName": "参考原声",
              "focus": [
                4.71,
                4.87
              ],
              "end": 4.87,
              "windowOnly": true
            }
          ],
          "fields": [
            {
              "id": "audible-onset",
              "kind": "listening",
              "label": "区间内是否听到起音",
              "value": [
                4.71,
                4.87
              ],
              "statusLabels": {
                "pass": "听到",
                "revise": "未听到",
                "unsure": "不确定"
              }
            }
          ]
        },
        {
          "id": "drum-av-repair-E2_C07",
          "group": "E2",
          "title": "E2_C07 · 29.010 秒",
          "type": "击打听辨",
          "source": "event_checklist_50.json · E2_C07",
          "focus": "右侧踩镲/镲片脉冲",
          "media": [
            {
              "id": "drum-av-repair-E2_C07",
              "kind": "audio",
              "label": "±80 ms 标注区间",
              "src": "media/drum-av-repair-E2_C07.wav",
              "origin": 28.93,
              "offset": 0,
              "sourceName": "参考原声",
              "focus": [
                28.93,
                29.09
              ],
              "end": 29.09,
              "windowOnly": true
            }
          ],
          "fields": [
            {
              "id": "audible-onset",
              "kind": "listening",
              "label": "区间内是否听到起音",
              "value": [
                28.93,
                29.09
              ],
              "statusLabels": {
                "pass": "听到",
                "revise": "未听到",
                "unsure": "不确定"
              }
            }
          ]
        },
        {
          "id": "drum-av-repair-E2_C10",
          "group": "E2",
          "title": "E2_C10 · 29.860 秒",
          "type": "击打听辨",
          "source": "event_checklist_50.json · E2_C10",
          "focus": "收尾军鼓+右镲重音",
          "media": [
            {
              "id": "drum-av-repair-E2_C10",
              "kind": "audio",
              "label": "±80 ms 标注区间",
              "src": "media/drum-av-repair-E2_C10.wav",
              "origin": 29.78,
              "offset": 0,
              "sourceName": "参考原声",
              "focus": [
                29.78,
                29.94
              ],
              "end": 29.94,
              "windowOnly": true
            }
          ],
          "fields": [
            {
              "id": "audible-onset",
              "kind": "listening",
              "label": "区间内是否听到起音",
              "value": [
                29.78,
                29.94
              ],
              "statusLabels": {
                "pass": "听到",
                "revise": "未听到",
                "unsure": "不确定"
              }
            }
          ]
        },
        {
          "id": "drum-av-repair-E3_C01",
          "group": "E3",
          "title": "E3_C01 · 33.970 秒",
          "type": "击打听辨",
          "source": "event_checklist_50.json · E3_C01",
          "focus": "前段军鼓清脆重击1",
          "media": [
            {
              "id": "drum-av-repair-E3_C01",
              "kind": "audio",
              "label": "±80 ms 标注区间",
              "src": "media/drum-av-repair-E3_C01.wav",
              "origin": 33.89,
              "offset": 0,
              "sourceName": "参考原声",
              "focus": [
                33.89,
                34.05
              ],
              "end": 34.05,
              "windowOnly": true
            }
          ],
          "fields": [
            {
              "id": "audible-onset",
              "kind": "listening",
              "label": "区间内是否听到起音",
              "value": [
                33.89,
                34.05
              ],
              "statusLabels": {
                "pass": "听到",
                "revise": "未听到",
                "unsure": "不确定"
              }
            }
          ]
        },
        {
          "id": "drum-av-repair-E3_C03",
          "group": "E3",
          "title": "E3_C03 · 34.310 秒",
          "type": "击打听辨",
          "source": "event_checklist_50.json · E3_C03",
          "focus": "中央军鼓单打",
          "media": [
            {
              "id": "drum-av-repair-E3_C03",
              "kind": "audio",
              "label": "±80 ms 标注区间",
              "src": "media/drum-av-repair-E3_C03.wav",
              "origin": 34.23,
              "offset": 0,
              "sourceName": "参考原声",
              "focus": [
                34.23,
                34.39
              ],
              "end": 34.39,
              "windowOnly": true
            }
          ],
          "fields": [
            {
              "id": "audible-onset",
              "kind": "listening",
              "label": "区间内是否听到起音",
              "value": [
                34.23,
                34.39
              ],
              "statusLabels": {
                "pass": "听到",
                "revise": "未听到",
                "unsure": "不确定"
              }
            }
          ]
        },
        {
          "id": "drum-av-repair-E4_C06",
          "group": "E4",
          "title": "E4_C06 · 71.070 秒",
          "type": "击打听辨",
          "source": "event_checklist_50.json · E4_C06",
          "focus": "第3次左臂扫击左上大镲",
          "media": [
            {
              "id": "drum-av-repair-E4_C06",
              "kind": "audio",
              "label": "±80 ms 标注区间",
              "src": "media/drum-av-repair-E4_C06.wav",
              "origin": 70.99,
              "offset": 0,
              "sourceName": "参考原声",
              "focus": [
                70.99,
                71.15
              ],
              "end": 71.15,
              "windowOnly": true
            }
          ],
          "fields": [
            {
              "id": "audible-onset",
              "kind": "listening",
              "label": "区间内是否听到起音",
              "value": [
                70.99,
                71.15
              ],
              "statusLabels": {
                "pass": "听到",
                "revise": "未听到",
                "unsure": "不确定"
              }
            }
          ]
        },
        {
          "id": "drum-av-repair-E4_C09",
          "group": "E4",
          "title": "E4_C09 · 72.320 秒",
          "type": "击打听辨",
          "source": "event_checklist_50.json · E4_C09",
          "focus": "右臂大幅扫击右上大镲2",
          "media": [
            {
              "id": "drum-av-repair-E4_C09",
              "kind": "audio",
              "label": "±80 ms 标注区间",
              "src": "media/drum-av-repair-E4_C09.wav",
              "origin": 72.24,
              "offset": 0,
              "sourceName": "参考原声",
              "focus": [
                72.24,
                72.4
              ],
              "end": 72.4,
              "windowOnly": true
            }
          ],
          "fields": [
            {
              "id": "audible-onset",
              "kind": "listening",
              "label": "区间内是否听到起音",
              "value": [
                72.24,
                72.4
              ],
              "statusLabels": {
                "pass": "听到",
                "revise": "未听到",
                "unsure": "不确定"
              }
            }
          ]
        },
        {
          "id": "drum-av-repair-E5_C06",
          "group": "E5",
          "title": "E5_C06 · 80.380 秒",
          "type": "击打听辨",
          "source": "event_checklist_50.json · E5_C06",
          "focus": "击打上方通鼓",
          "media": [
            {
              "id": "drum-av-repair-E5_C06",
              "kind": "audio",
              "label": "±80 ms 标注区间",
              "src": "media/drum-av-repair-E5_C06.wav",
              "origin": 80.3,
              "offset": 0,
              "sourceName": "参考原声",
              "focus": [
                80.3,
                80.46
              ],
              "end": 80.46,
              "windowOnly": true
            }
          ],
          "fields": [
            {
              "id": "audible-onset",
              "kind": "listening",
              "label": "区间内是否听到起音",
              "value": [
                80.3,
                80.46
              ],
              "statusLabels": {
                "pass": "听到",
                "revise": "未听到",
                "unsure": "不确定"
              }
            }
          ]
        },
        {
          "id": "drum-av-repair-E5_C09",
          "group": "E5",
          "title": "E5_C09 · 81.640 秒",
          "type": "击打听辨",
          "source": "event_checklist_50.json · E5_C09",
          "focus": "左臂击最左下方大镲",
          "media": [
            {
              "id": "drum-av-repair-E5_C09",
              "kind": "audio",
              "label": "±80 ms 标注区间",
              "src": "media/drum-av-repair-E5_C09.wav",
              "origin": 81.56,
              "offset": 0,
              "sourceName": "参考原声",
              "focus": [
                81.56,
                81.72
              ],
              "end": 81.72,
              "windowOnly": true
            }
          ],
          "fields": [
            {
              "id": "audible-onset",
              "kind": "listening",
              "label": "区间内是否听到起音",
              "value": [
                81.56,
                81.72
              ],
              "statusLabels": {
                "pass": "听到",
                "revise": "未听到",
                "unsure": "不确定"
              }
            }
          ]
        }
      ]
    }
  ],
  "reviewed": [
    {
      "id": "coach-review-yinuo",
      "memo": "",
      "fields": [
        {
          "id": "speech-start",
          "original": 822.8,
          "status": "pass",
          "correction": null,
          "note": ""
        },
        {
          "id": "speech-end",
          "original": 828,
          "status": "pass",
          "correction": null,
          "note": ""
        },
        {
          "id": "player",
          "original": "一诺",
          "status": "pass",
          "correction": null,
          "note": ""
        },
        {
          "id": "statement",
          "original": "一诺的艾琳残血，通过兵线回复并存活；不要求把解说的“百分之一”解释为经过测算的精确生命比例。",
          "status": "pass",
          "correction": null,
          "note": ""
        },
        {
          "id": "action",
          "original": [
            819,
            826.838
          ],
          "status": "revise",
          "correction": [
            819,
            826.838
          ],
          "note": ""
        }
      ]
    },
    {
      "id": "mid-duel-changsheng-protect",
      "memo": "",
      "fields": [
        {
          "id": "speech-start",
          "original": 710,
          "status": "pass",
          "correction": null,
          "note": ""
        },
        {
          "id": "speech-end",
          "original": 716,
          "status": "pass",
          "correction": null,
          "note": ""
        },
        {
          "id": "player",
          "original": "长生",
          "status": "pass",
          "correction": null,
          "note": ""
        },
        {
          "id": "statement",
          "original": "长生的冰冻保护一诺，解说强调“又是长生／如果没有长生，一诺现在已经没了”。不要求把反事实点评变成可测算伤害或血量。",
          "status": "pass",
          "correction": null,
          "note": ""
        },
        {
          "id": "action",
          "original": [
            706,
            714
          ],
          "status": "pass",
          "correction": null,
          "note": ""
        }
      ]
    },
    {
      "id": "assembly-manual-Q04-T05",
      "memo": "",
      "fields": [
        {
          "id": "Q04-T05-range",
          "original": [
            508.406,
            513.716
          ],
          "status": "pass",
          "correction": null,
          "note": ""
        },
        {
          "id": "Q04-T05-248",
          "original": [
            508.406,
            509.9
          ],
          "status": "pass",
          "correction": null,
          "note": ""
        },
        {
          "id": "Q04-T05-249",
          "original": [
            509.984,
            511.466
          ],
          "status": "pass",
          "correction": null,
          "note": ""
        },
        {
          "id": "Q04-T05-250",
          "original": [
            511.476,
            513.716
          ],
          "status": "pass",
          "correction": null,
          "note": ""
        },
        {
          "id": "Q04-T05-meaning",
          "original": "扳手要求之后拿取扳手，将工具放入连接处并开始紧固，作为同一连续工具响应。",
          "status": "pass",
          "correction": null,
          "note": ""
        },
        {
          "id": "Q04-F3",
          "original": "另一处紧固指导明确要求使用扳手。",
          "status": "pass",
          "correction": null,
          "note": ""
        }
      ]
    },
    {
      "id": "assembly-manual-Q10-source-gap",
      "memo": "",
      "fields": [
        {
          "id": "Q10-F2-review",
          "original": "「放到底」可作为沿插入方向推到尽可能深处的等价表述。",
          "status": "pass",
          "correction": null,
          "note": ""
        },
        {
          "id": "Q10-T05-review",
          "original": [
            750.707,
            757.487
          ],
          "status": "pass",
          "correction": null,
          "note": ""
        },
        {
          "id": "M08-05-review",
          "original": "这段至少有一次取盘或放盘尝试。两只托盘是否都已到位，需要独立画面支持。",
          "status": "revise",
          "correction": "确认，第一个749.420s,第二个755.690",
          "note": ""
        }
      ]
    },
    {
      "id": "drum-av-repair-E1_C02",
      "memo": "",
      "fields": [
        {
          "id": "audible-onset",
          "original": [
            3.69,
            3.85
          ],
          "status": "pass",
          "correction": null,
          "note": ""
        }
      ]
    },
    {
      "id": "drum-av-repair-E1_C06",
      "memo": "",
      "fields": [
        {
          "id": "audible-onset",
          "original": [
            4.71,
            4.87
          ],
          "status": "pass",
          "correction": null,
          "note": ""
        }
      ]
    },
    {
      "id": "drum-av-repair-E2_C07",
      "memo": "",
      "fields": [
        {
          "id": "audible-onset",
          "original": [
            28.93,
            29.09
          ],
          "status": "pass",
          "correction": null,
          "note": ""
        }
      ]
    },
    {
      "id": "drum-av-repair-E2_C10",
      "memo": "",
      "fields": [
        {
          "id": "audible-onset",
          "original": [
            29.78,
            29.94
          ],
          "status": "pass",
          "correction": null,
          "note": ""
        }
      ]
    },
    {
      "id": "drum-av-repair-E3_C01",
      "memo": "",
      "fields": [
        {
          "id": "audible-onset",
          "original": [
            33.89,
            34.05
          ],
          "status": "pass",
          "correction": null,
          "note": ""
        }
      ]
    },
    {
      "id": "drum-av-repair-E3_C03",
      "memo": "",
      "fields": [
        {
          "id": "audible-onset",
          "original": [
            34.23,
            34.39
          ],
          "status": "pass",
          "correction": null,
          "note": ""
        }
      ]
    },
    {
      "id": "drum-av-repair-E4_C06",
      "memo": "",
      "fields": [
        {
          "id": "audible-onset",
          "original": [
            70.99,
            71.15
          ],
          "status": "pass",
          "correction": null,
          "note": ""
        }
      ]
    },
    {
      "id": "drum-av-repair-E4_C09",
      "memo": "",
      "fields": [
        {
          "id": "audible-onset",
          "original": [
            72.24,
            72.4
          ],
          "status": "pass",
          "correction": null,
          "note": ""
        }
      ]
    },
    {
      "id": "drum-av-repair-E5_C06",
      "memo": "",
      "fields": [
        {
          "id": "audible-onset",
          "original": [
            80.3,
            80.46
          ],
          "status": "pass",
          "correction": null,
          "note": ""
        }
      ]
    },
    {
      "id": "drum-av-repair-E5_C09",
      "memo": "",
      "fields": [
        {
          "id": "audible-onset",
          "original": [
            81.56,
            81.72
          ],
          "status": "pass",
          "correction": null,
          "note": ""
        }
      ]
    }
  ],
  "reviewContext": {
    "coach-review-yinuo": {
      "action": {
        "before": [
          819,
          828
        ]
      }
    },
    "assembly-manual-Q10-source-gap": {
      "M08-05-review": {
        "marks": [
          {
            "label": "第一只托盘",
            "time": 749.42
          },
          {
            "label": "第二只托盘",
            "time": 755.69
          }
        ]
      }
    }
  }
};
