window.CROSSCHECK_SAMPLE = {
  "version": "2026-12-07",
  "samplePercent": 50,
  "tasks": [
    {
      "slug": "coach-review",
      "name": "五路复盘",
      "clock": "轩染基准视角 / 发放后的官播音轨",
      "total": 5,
      "units": [
        {
          "id": "coach-review-zhongyi",
          "title": "钟意被集火",
          "type": "解说节点",
          "priority": false,
          "source": "structured-av.json · nodes/zhongyi",
          "focus": "从「直接主动冲上去」起，覆盖集火击杀。",
          "media": [
            {
              "id": "coach-review-zhongyi-speech",
              "kind": "audio",
              "label": "官播解说原声",
              "src": "media/coach-review-zhongyi-speech.wav",
              "origin": 357,
              "offset": 0,
              "sourceName": "commentary.m4a",
              "focus": [
                361.4,
                365
              ],
              "end": 369
            },
            {
              "id": "coach-review-zhongyi-action",
              "kind": "video",
              "label": "钟意视角 · 实际操作",
              "src": "media/coach-review-zhongyi-action.mp4",
              "origin": 352,
              "offset": -1.9,
              "sourceName": "zhongyi.mp4",
              "focus": [
                359.62,
                363.717
              ],
              "end": 370
            }
          ],
          "note": "既有听辨边界范围（起点 / 终点） 361.2–361.8 / 364.6–365.2 秒",
          "fields": [
            {
              "id": "speech-start",
              "label": "解说起点",
              "kind": "time",
              "value": 361.4,
              "player": "coach-review-zhongyi-speech",
              "question": "首个属于该节点的话语从何时开始？"
            },
            {
              "id": "speech-end",
              "label": "解说终点",
              "kind": "time",
              "value": 365,
              "player": "coach-review-zhongyi-speech",
              "question": "该节点完整语义在何时结束？"
            },
            {
              "id": "player",
              "label": "亮框对象",
              "value": "钟意",
              "question": "解说指向的选手是否正确？"
            },
            {
              "id": "statement",
              "label": "解说事实",
              "value": "钟意的大司命在红区被集火击杀；这是关键失误，不是击杀对手。",
              "question": "听到的具体语义与现有事实是否一致？"
            },
            {
              "id": "action",
              "label": "画面操作及时间范围",
              "kind": "range",
              "value": [
                359.62,
                363.717
              ],
              "player": "coach-review-zhongyi-action",
              "question": "该视角在这段范围内能否看到与解说对应的实际操作？"
            }
          ]
        },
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
        },
        {
          "id": "coach-review-dashuai",
          "title": "大帅盾山合体",
          "type": "解说节点",
          "priority": false,
          "source": "structured-av.json · nodes/dashuai",
          "focus": "核对明确的盾山合体分句。",
          "media": [
            {
              "id": "coach-review-dashuai-speech",
              "kind": "audio",
              "label": "官播解说原声",
              "src": "media/coach-review-dashuai-speech.wav",
              "origin": 807,
              "offset": 0,
              "sourceName": "commentary.m4a",
              "focus": [
                811.5,
                812.9
              ],
              "end": 817
            },
            {
              "id": "coach-review-dashuai-action",
              "kind": "video",
              "label": "大帅视角 · 实际操作",
              "src": "media/coach-review-dashuai-action.mp4",
              "origin": 805,
              "offset": -5,
              "sourceName": "dashuai.mp4",
              "focus": [
                812.372,
                816
              ],
              "end": 819
            }
          ],
          "note": "既有听辨边界范围（起点 / 终点） 811.4–811.8 / 812.6–813.1 秒",
          "fields": [
            {
              "id": "speech-start",
              "label": "解说起点",
              "kind": "time",
              "value": 811.5,
              "player": "coach-review-dashuai-speech",
              "question": "首个属于该节点的话语从何时开始？"
            },
            {
              "id": "speech-end",
              "label": "解说终点",
              "kind": "time",
              "value": 812.9,
              "player": "coach-review-dashuai-speech",
              "question": "该节点完整语义在何时结束？"
            },
            {
              "id": "player",
              "label": "亮框对象",
              "value": "大帅",
              "question": "解说指向的选手是否正确？"
            },
            {
              "id": "statement",
              "label": "解说事实",
              "value": "解说提到盾山在这里合体或保护；窗口应为大帅。只取这条明确的盾山分句，不把后续不明指代强行归给大帅。",
              "question": "听到的具体语义与现有事实是否一致？"
            },
            {
              "id": "action",
              "label": "画面操作及时间范围",
              "kind": "range",
              "value": [
                812.372,
                816
              ],
              "player": "coach-review-dashuai-action",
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
          "id": "mid-duel-changsheng-freeze",
          "title": "长生蓝区冰冻",
          "type": "解说节点",
          "priority": true,
          "source": "structured-av.json · nodes/changsheng-freeze",
          "focus": "核对「临危不乱，这一个冻」，同时确认回放点评与实时操作的时间差。",
          "media": [
            {
              "id": "mid-duel-changsheng-freeze-speech",
              "kind": "audio",
              "label": "官播解说原声",
              "src": "media/mid-duel-changsheng-freeze-speech.wav",
              "origin": 555,
              "offset": 0,
              "sourceName": "commentary.m4a",
              "focus": [
                559,
                561.5
              ],
              "end": 566
            },
            {
              "id": "mid-duel-changsheng-freeze-action",
              "kind": "video",
              "label": "长生视角 · 实际操作",
              "src": "media/mid-duel-changsheng-freeze-action.mp4",
              "origin": 501,
              "offset": 0,
              "sourceName": "changsheng.mp4",
              "focus": [
                508.089,
                513.367
              ],
              "end": 520
            }
          ],
          "note": "既有听辨边界范围（起点 / 终点） 558.6–559.3 / 561.2–561.7 秒",
          "fields": [
            {
              "id": "speech-start",
              "label": "解说起点",
              "kind": "time",
              "value": 559,
              "player": "mid-duel-changsheng-freeze-speech",
              "question": "首个属于该节点的话语从何时开始？"
            },
            {
              "id": "speech-end",
              "label": "解说终点",
              "kind": "time",
              "value": 561.5,
              "player": "mid-duel-changsheng-freeze-speech",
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
              "value": "长生王昭君在蓝区临危不乱的关键冰冻；此句为官播回放点评，须将话语与更早的实时操作分别定位。",
              "question": "听到的具体语义与现有事实是否一致？"
            },
            {
              "id": "action",
              "label": "画面操作及时间范围",
              "kind": "range",
              "value": [
                508.089,
                513.367
              ],
              "player": "mid-duel-changsheng-freeze-action",
              "question": "该视角在这段范围内能否看到与解说对应的实际操作？"
            }
          ]
        },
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
          "id": "assembly-manual-Q09-T01",
          "title": "Q09 · 第一次提醒与扳手插入",
          "type": "装配核对",
          "priority": false,
          "source": "HoloAssist · z057-june-28-22-rashult_assemble",
          "focus": "对照第一次提醒前的紧固、两次插扳手动作和第二次提醒，核对动作发生在哪一阶段。",
          "media": [
            {
              "id": "assembly-manual-Q09-T01-recording",
              "kind": "video",
              "label": "装配原片 · 声画",
              "src": "media/assembly-manual-Q09-T01-recording.mp4",
              "origin": 1029,
              "offset": 0,
              "sourceName": "recording.mp4",
              "focus": [
                1035.182,
                1038.465
              ],
              "end": 1048
            }
          ],
          "question": {
            "id": "Q09",
            "title": "轮子紧固的追加要求",
            "text": "轮子紧固阶段，指导者先提出工具要求，后来又补充提醒。第二次相较第一次新增了什么？请对照提醒前、两次提醒之间和提醒后的实际工具动作，不要将所有情况概括成“应该使用工具”。"
          },
          "evidence": {
            "518": {
              "modality": "画面",
              "range": [
                1031.825,
                1035.5
              ],
              "player": "assembly-manual-Q09-T01-recording",
              "attributes": [
                [
                  "动作",
                  "screw"
                ],
                [
                  "对象",
                  "wheel"
                ],
                [
                  "动作判定",
                  "Correct Action"
                ]
              ]
            },
            "519": {
              "modality": "语音",
              "range": [
                1035.182,
                1037.494
              ],
              "player": "assembly-manual-Q09-T01-recording",
              "attributes": [
                [
                  "原转录",
                  "Please use the wrenches to tighten it up."
                ]
              ]
            },
            "522": {
              "modality": "画面",
              "range": [
                1040.757,
                1041.779
              ],
              "player": "assembly-manual-Q09-T01-recording",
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
            "524": {
              "modality": "语音",
              "range": [
                1044.982,
                1046.918
              ],
              "player": "assembly-manual-Q09-T01-recording",
              "attributes": [
                [
                  "原转录",
                  "Please take both wrenches."
                ],
                [
                  "这句针对的事件",
                  "#523"
                ]
              ]
            },
            "754": {
              "modality": "画面",
              "range": [
                1037.877,
                1038.465
              ],
              "player": "assembly-manual-Q09-T01-recording",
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
            }
          },
          "fields": [
            {
              "id": "Q09-T01-range",
              "label": "Q09-T01 · 时间区间",
              "kind": "range",
              "value": [
                1035.182,
                1037.494
              ],
              "player": "assembly-manual-Q09-T01-recording",
              "question": "该事件的起止边界是否覆盖实际口头指导？",
              "evidence": [
                519
              ],
              "alternates": []
            },
            {
              "id": "Q09-T01-meaning",
              "label": "Q09-T01 · 事件内容",
              "value": "指导者先提出使用扳手紧固的要求。",
              "question": "实际声画是否支持该事件描述及对象？",
              "evidence": [
                518,
                519
              ]
            },
            {
              "id": "Q09-T02-range",
              "label": "Q09-T02 · 时间区间",
              "kind": "range",
              "value": [
                1037.877,
                1038.465
              ],
              "player": "assembly-manual-Q09-T01-recording",
              "question": "该事件的起止边界是否覆盖实际可见动作？",
              "evidence": [
                754,
                522
              ],
              "alternates": [
                [
                  1040.757,
                  1041.779
                ]
              ]
            },
            {
              "id": "Q09-T02-meaning",
              "label": "Q09-T02 · 事件内容",
              "value": "第一次工具提醒之后、第二次追加提醒之前，已有扳手实际放入连接处。两处等价插入动作任一即可证明此前已用工具。",
              "question": "实际声画是否支持该事件描述及对象？",
              "evidence": [
                519,
                754,
                522,
                524
              ]
            },
            {
              "id": "Q09-F1",
              "label": "Q09-F1 · 关联事实",
              "value": "第二次工具提醒之前已经出现扳手放入连接处的动作。",
              "question": "对照下方各片段，判断原片是否支持这个事实。",
              "evidence": [
                519,
                754,
                522,
                524
              ]
            }
          ]
        },
        {
          "id": "assembly-manual-Q03-source-gap",
          "title": "Q03 · 放下托盘后改拿半框",
          "type": "补审",
          "priority": false,
          "source": "HoloAssist · z057-june-28-22-rashult_assemble",
          "focus": "原数据把放下托盘和拿起半框分开标注。本题把它们作为同一次换件响应。",
          "media": [
            {
              "id": "assembly-manual-Q03-source-gap-recording",
              "kind": "video",
              "label": "装配原片 · 声画",
              "src": "media/assembly-manual-Q03-source-gap-recording.mp4",
              "origin": 309,
              "offset": 0,
              "sourceName": "recording.mp4",
              "focus": [
                314.092,
                316.086
              ],
              "end": 320
            }
          ],
          "question": {
            "id": "Q03",
            "title": "连接要求的变化",
            "text": "录像中关于底部与侧部连接的两次指导，表面上似乎不一致。这两次分别处于什么操作阶段，操作者当时正在处理什么对象，之后做了什么？这些证据支持怎样的阶段要求，是否存在真正的指令冲突？"
          },
          "evidence": {
            "146": {
              "modality": "语音",
              "range": [
                311.982,
                317.4
              ],
              "player": "assembly-manual-Q03-source-gap-recording",
              "attributes": [
                [
                  "原转录",
                  "Next, please take the side pieces and connect them to the bottom."
                ],
                [
                  "这句针对的事件",
                  "#556"
                ]
              ]
            },
            "149": {
              "modality": "画面",
              "range": [
                315.306,
                316.086
              ],
              "player": "assembly-manual-Q03-source-gap-recording",
              "attributes": [
                [
                  "动作",
                  "grab"
                ],
                [
                  "对象",
                  "half_frame"
                ],
                [
                  "动作判定",
                  "Correct Action"
                ]
              ]
            },
            "632": {
              "modality": "画面",
              "range": [
                314.092,
                315.229
              ],
              "player": "assembly-manual-Q03-source-gap-recording",
              "attributes": [
                [
                  "动作",
                  "place"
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
              "id": "Q03-T05-review",
              "label": "Q03-T05 · 连续换件",
              "kind": "range",
              "value": [
                314.092,
                316.086
              ],
              "question": "原片能否看到这两步构成同一次换件？如果连续但起止需要调整，请填写新区间。如果动作关系有误，请在说明里指出。",
              "evidence": [
                146,
                632,
                149
              ],
              "player": "assembly-manual-Q03-source-gap-recording"
            }
          ]
        },
        {
          "id": "assembly-manual-Q06-source-gap",
          "title": "Q06 · 转动架体与长侧面",
          "type": "补审",
          "priority": false,
          "source": "HoloAssist · z057-june-28-22-rashult_assemble",
          "focus": "原数据记录了旋转、放置和长侧面指令。请核对本题合并的响应区间及手册中能指认的支撑面。",
          "media": [
            {
              "id": "assembly-manual-Q06-source-gap-recording",
              "kind": "video",
              "label": "装配原片 · 声画",
              "src": "media/assembly-manual-Q06-source-gap-recording.mp4",
              "origin": 772,
              "offset": 0,
              "sourceName": "recording.mp4",
              "focus": [
                777.465,
                791.898
              ],
              "end": 794
            }
          ],
          "question": {
            "id": "Q06",
            "title": "调整姿态的对象与目标",
            "text": "录像后半段，指导者连续要求调整摆放姿态。几次提醒分别在纠正什么？请对应当时操作者实际移动的对象、提醒内容和后续变化，说明目标姿态以及录像能否证明已达到该目标。"
          },
          "evidence": {
            "393": {
              "modality": "语音",
              "range": [
                777.465,
                781.4
              ],
              "player": "assembly-manual-Q06-source-gap-recording",
              "attributes": [
                [
                  "原转录",
                  "Please rotate the entire cabinet such that it's horizontal on the table."
                ],
                [
                  "这句针对的事件",
                  "#392"
                ]
              ]
            },
            "394": {
              "modality": "画面",
              "range": [
                777.71,
                781.43
              ],
              "player": "assembly-manual-Q06-source-gap-recording",
              "attributes": [
                [
                  "动作",
                  "rotate"
                ],
                [
                  "对象",
                  "utility_cart"
                ],
                [
                  "动作判定",
                  "Wrong Action, corrected by instructor verbally"
                ],
                [
                  "纠错说明",
                  "The student should make sure it's on its long side."
                ],
                [
                  "对应纠正事件",
                  "#395"
                ]
              ]
            },
            "395": {
              "modality": "语音",
              "range": [
                782.429,
                784.494
              ],
              "player": "assembly-manual-Q06-source-gap-recording",
              "attributes": [
                [
                  "原转录",
                  "Please make sure it's on its long side."
                ],
                [
                  "这句针对的事件",
                  "#394,716"
                ]
              ]
            },
            "397": {
              "modality": "画面",
              "range": [
                785.563,
                791.898
              ],
              "player": "assembly-manual-Q06-source-gap-recording",
              "attributes": [
                [
                  "动作",
                  "place"
                ],
                [
                  "对象",
                  "utility_cart"
                ],
                [
                  "动作判定",
                  "Correct Action"
                ]
              ]
            },
            "716": {
              "modality": "画面",
              "range": [
                781.451,
                783.569
              ],
              "player": "assembly-manual-Q06-source-gap-recording",
              "attributes": [
                [
                  "动作",
                  "place"
                ],
                [
                  "对象",
                  "utility_cart"
                ],
                [
                  "动作判定",
                  "Wrong Action, corrected by instructor verbally"
                ],
                [
                  "纠错说明",
                  "The student should make sure it's on its long side."
                ],
                [
                  "对应纠正事件",
                  "#395"
                ]
              ]
            }
          },
          "fields": [
            {
              "id": "Q06-T05-review",
              "label": "Q06-T05 · 连续转放",
              "kind": "range",
              "value": [
                777.71,
                783.569
              ],
              "question": "转动并放下整个架体是否构成同一次响应？这个区间是否应在后一次重新放置之前结束？",
              "evidence": [
                393,
                394,
                716,
                397
              ],
              "player": "assembly-manual-Q06-source-gap-recording"
            },
            {
              "id": "M07-03-review",
              "label": "M07-03 · 长侧面的图示依据",
              "value": "原片画面足以指认指导所说的长侧面。",
              "question": "听完长侧面指令后，画面能否确定图示应指向哪一面？能辨认时可记下对应秒数。",
              "evidence": [
                394,
                716,
                395,
                397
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
          "id": "drum-av-repair-E1_C01",
          "group": "E1",
          "title": "E1_C01 · 3.520 秒",
          "type": "击打听辨",
          "source": "event_checklist_50.json · E1_C01",
          "focus": "第1次右棒军鼓重拍+右镲脉冲",
          "media": [
            {
              "id": "drum-av-repair-E1_C01",
              "kind": "audio",
              "label": "±80 ms 标注区间",
              "src": "media/drum-av-repair-E1_C01.wav",
              "origin": 3.44,
              "offset": 0,
              "sourceName": "参考原声",
              "focus": [
                3.44,
                3.6
              ],
              "end": 3.6,
              "windowOnly": true
            }
          ],
          "fields": [
            {
              "id": "audible-onset",
              "kind": "listening",
              "label": "区间内是否听到起音",
              "value": [
                3.44,
                3.6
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
          "id": "drum-av-repair-E1_C03",
          "group": "E1",
          "title": "E1_C03 · 3.940 秒",
          "type": "击打听辨",
          "source": "event_checklist_50.json · E1_C03",
          "focus": "第2次右棒军鼓重拍",
          "media": [
            {
              "id": "drum-av-repair-E1_C03",
              "kind": "audio",
              "label": "±80 ms 标注区间",
              "src": "media/drum-av-repair-E1_C03.wav",
              "origin": 3.86,
              "offset": 0,
              "sourceName": "参考原声",
              "focus": [
                3.86,
                4.02
              ],
              "end": 4.02,
              "windowOnly": true
            }
          ],
          "fields": [
            {
              "id": "audible-onset",
              "kind": "listening",
              "label": "区间内是否听到起音",
              "value": [
                3.86,
                4.02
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
          "id": "drum-av-repair-E1_C09",
          "group": "E1",
          "title": "E1_C09 · 5.590 秒",
          "type": "击打听辨",
          "source": "event_checklist_50.json · E1_C09",
          "focus": "第6次右棒军鼓重拍",
          "media": [
            {
              "id": "drum-av-repair-E1_C09",
              "kind": "audio",
              "label": "±80 ms 标注区间",
              "src": "media/drum-av-repair-E1_C09.wav",
              "origin": 5.51,
              "offset": 0,
              "sourceName": "参考原声",
              "focus": [
                5.51,
                5.67
              ],
              "end": 5.67,
              "windowOnly": true
            }
          ],
          "fields": [
            {
              "id": "audible-onset",
              "kind": "listening",
              "label": "区间内是否听到起音",
              "value": [
                5.51,
                5.67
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
          "id": "drum-av-repair-E2_C01",
          "group": "E2",
          "title": "E2_C01 · 26.990 秒",
          "type": "击打听辨",
          "source": "event_checklist_50.json · E2_C01",
          "focus": "起点军鼓重拍",
          "media": [
            {
              "id": "drum-av-repair-E2_C01",
              "kind": "audio",
              "label": "±80 ms 标注区间",
              "src": "media/drum-av-repair-E2_C01.wav",
              "origin": 26.91,
              "offset": 0,
              "sourceName": "参考原声",
              "focus": [
                26.91,
                27.07
              ],
              "end": 27.07,
              "windowOnly": true
            }
          ],
          "fields": [
            {
              "id": "audible-onset",
              "kind": "listening",
              "label": "区间内是否听到起音",
              "value": [
                26.91,
                27.07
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
          "id": "drum-av-repair-E2_C03",
          "group": "E2",
          "title": "E2_C03 · 27.860 秒",
          "type": "击打听辨",
          "source": "event_checklist_50.json · E2_C03",
          "focus": "军鼓重音",
          "media": [
            {
              "id": "drum-av-repair-E2_C03",
              "kind": "audio",
              "label": "±80 ms 标注区间",
              "src": "media/drum-av-repair-E2_C03.wav",
              "origin": 27.78,
              "offset": 0,
              "sourceName": "参考原声",
              "focus": [
                27.78,
                27.94
              ],
              "end": 27.94,
              "windowOnly": true
            }
          ],
          "fields": [
            {
              "id": "audible-onset",
              "kind": "listening",
              "label": "区间内是否听到起音",
              "value": [
                27.78,
                27.94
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
          "id": "drum-av-repair-E2_C08",
          "group": "E2",
          "title": "E2_C08 · 29.130 秒",
          "type": "击打听辨",
          "source": "event_checklist_50.json · E2_C08",
          "focus": "+2.09s高举后军鼓重击",
          "media": [
            {
              "id": "drum-av-repair-E2_C08",
              "kind": "audio",
              "label": "±80 ms 标注区间",
              "src": "media/drum-av-repair-E2_C08.wav",
              "origin": 29.05,
              "offset": 0,
              "sourceName": "参考原声",
              "focus": [
                29.05,
                29.21
              ],
              "end": 29.21,
              "windowOnly": true
            }
          ],
          "fields": [
            {
              "id": "audible-onset",
              "kind": "listening",
              "label": "区间内是否听到起音",
              "value": [
                29.05,
                29.21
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
          "id": "drum-av-repair-E3_C02",
          "group": "E3",
          "title": "E3_C02 · 34.090 秒",
          "type": "击打听辨",
          "source": "event_checklist_50.json · E3_C02",
          "focus": "前段军鼓清脆重击2",
          "media": [
            {
              "id": "drum-av-repair-E3_C02",
              "kind": "audio",
              "label": "±80 ms 标注区间",
              "src": "media/drum-av-repair-E3_C02.wav",
              "origin": 34.01,
              "offset": 0,
              "sourceName": "参考原声",
              "focus": [
                34.01,
                34.17
              ],
              "end": 34.17,
              "windowOnly": true
            }
          ],
          "fields": [
            {
              "id": "audible-onset",
              "kind": "listening",
              "label": "区间内是否听到起音",
              "value": [
                34.01,
                34.17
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
          "id": "drum-av-repair-E3_C05",
          "group": "E3",
          "title": "E3_C05 · 34.610 秒",
          "type": "击打听辨",
          "source": "event_checklist_50.json · E3_C05",
          "focus": "中央军鼓强重音",
          "media": [
            {
              "id": "drum-av-repair-E3_C05",
              "kind": "audio",
              "label": "±80 ms 标注区间",
              "src": "media/drum-av-repair-E3_C05.wav",
              "origin": 34.53,
              "offset": 0,
              "sourceName": "参考原声",
              "focus": [
                34.53,
                34.69
              ],
              "end": 34.69,
              "windowOnly": true
            }
          ],
          "fields": [
            {
              "id": "audible-onset",
              "kind": "listening",
              "label": "区间内是否听到起音",
              "value": [
                34.53,
                34.69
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
          "id": "drum-av-repair-E3_C11",
          "group": "E3",
          "title": "E3_C11 · 35.240 秒",
          "type": "击打听辨",
          "source": "event_checklist_50.json · E3_C11",
          "focus": "最后一次重击之前的中央军鼓击打",
          "media": [
            {
              "id": "drum-av-repair-E3_C11",
              "kind": "audio",
              "label": "±80 ms 标注区间",
              "src": "media/drum-av-repair-E3_C11.wav",
              "origin": 35.16,
              "offset": 0,
              "sourceName": "参考原声",
              "focus": [
                35.16,
                35.32
              ],
              "end": 35.32,
              "windowOnly": true
            }
          ],
          "fields": [
            {
              "id": "audible-onset",
              "kind": "listening",
              "label": "区间内是否听到起音",
              "value": [
                35.16,
                35.32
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
          "id": "drum-av-repair-E4_C03",
          "group": "E4",
          "title": "E4_C03 · 69.870 秒",
          "type": "击打听辨",
          "source": "event_checklist_50.json · E4_C03",
          "focus": "左手击左中通鼓",
          "media": [
            {
              "id": "drum-av-repair-E4_C03",
              "kind": "audio",
              "label": "±80 ms 标注区间",
              "src": "media/drum-av-repair-E4_C03.wav",
              "origin": 69.79,
              "offset": 0,
              "sourceName": "参考原声",
              "focus": [
                69.79,
                69.95
              ],
              "end": 69.95,
              "windowOnly": true
            }
          ],
          "fields": [
            {
              "id": "audible-onset",
              "kind": "listening",
              "label": "区间内是否听到起音",
              "value": [
                69.79,
                69.95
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
          "id": "drum-av-repair-E4_C05",
          "group": "E4",
          "title": "E4_C05 · 70.820 秒",
          "type": "击打听辨",
          "source": "event_checklist_50.json · E4_C05",
          "focus": "第2次左臂扫击左上大镲",
          "media": [
            {
              "id": "drum-av-repair-E4_C05",
              "kind": "audio",
              "label": "±80 ms 标注区间",
              "src": "media/drum-av-repair-E4_C05.wav",
              "origin": 70.74,
              "offset": 0,
              "sourceName": "参考原声",
              "focus": [
                70.74,
                70.9
              ],
              "end": 70.9,
              "windowOnly": true
            }
          ],
          "fields": [
            {
              "id": "audible-onset",
              "kind": "listening",
              "label": "区间内是否听到起音",
              "value": [
                70.74,
                70.9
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
          "id": "drum-av-repair-E4_C10",
          "group": "E4",
          "title": "E4_C10 · 72.760 秒",
          "type": "击打听辨",
          "source": "event_checklist_50.json · E4_C10",
          "focus": "双臂大幅张开高潮大镲",
          "media": [
            {
              "id": "drum-av-repair-E4_C10",
              "kind": "audio",
              "label": "±80 ms 标注区间",
              "src": "media/drum-av-repair-E4_C10.wav",
              "origin": 72.68,
              "offset": 0,
              "sourceName": "参考原声",
              "focus": [
                72.68,
                72.84
              ],
              "end": 72.84,
              "windowOnly": true
            }
          ],
          "fields": [
            {
              "id": "audible-onset",
              "kind": "listening",
              "label": "区间内是否听到起音",
              "value": [
                72.68,
                72.84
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
          "id": "drum-av-repair-E5_C01",
          "group": "E5",
          "title": "E5_C01 · 78.500 秒",
          "type": "击打听辨",
          "source": "event_checklist_50.json · E5_C01",
          "focus": "左手击左下落地通鼓",
          "media": [
            {
              "id": "drum-av-repair-E5_C01",
              "kind": "audio",
              "label": "±80 ms 标注区间",
              "src": "media/drum-av-repair-E5_C01.wav",
              "origin": 78.42,
              "offset": 0,
              "sourceName": "参考原声",
              "focus": [
                78.42,
                78.58
              ],
              "end": 78.58,
              "windowOnly": true
            }
          ],
          "fields": [
            {
              "id": "audible-onset",
              "kind": "listening",
              "label": "区间内是否听到起音",
              "value": [
                78.42,
                78.58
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
          "id": "drum-av-repair-E5_C02",
          "group": "E5",
          "title": "E5_C02 · 78.660 秒",
          "type": "击打听辨",
          "source": "event_checklist_50.json · E5_C02",
          "focus": "左手击最左大镲",
          "media": [
            {
              "id": "drum-av-repair-E5_C02",
              "kind": "audio",
              "label": "±80 ms 标注区间",
              "src": "media/drum-av-repair-E5_C02.wav",
              "origin": 78.58,
              "offset": 0,
              "sourceName": "参考原声",
              "focus": [
                78.58,
                78.74
              ],
              "end": 78.74,
              "windowOnly": true
            }
          ],
          "fields": [
            {
              "id": "audible-onset",
              "kind": "listening",
              "label": "区间内是否听到起音",
              "value": [
                78.58,
                78.74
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
          "id": "drum-av-repair-E5_C08",
          "group": "E5",
          "title": "E5_C08 · 81.330 秒",
          "type": "击打听辨",
          "source": "event_checklist_50.json · E5_C08",
          "focus": "左臂够击左上大镲",
          "media": [
            {
              "id": "drum-av-repair-E5_C08",
              "kind": "audio",
              "label": "±80 ms 标注区间",
              "src": "media/drum-av-repair-E5_C08.wav",
              "origin": 81.25,
              "offset": 0,
              "sourceName": "参考原声",
              "focus": [
                81.25,
                81.41
              ],
              "end": 81.41,
              "windowOnly": true
            }
          ],
          "fields": [
            {
              "id": "audible-onset",
              "kind": "listening",
              "label": "区间内是否听到起音",
              "value": [
                81.25,
                81.41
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
      "id": "coach-review-zhongyi",
      "memo": "",
      "fields": [
        {
          "id": "speech-start",
          "original": 361.4,
          "status": "pass",
          "correction": null,
          "note": ""
        },
        {
          "id": "speech-end",
          "original": 365,
          "status": "pass",
          "correction": null,
          "note": ""
        },
        {
          "id": "player",
          "original": "钟意",
          "status": "pass",
          "correction": null,
          "note": ""
        },
        {
          "id": "statement",
          "original": "钟意的大司命在红区被集火击杀；这是关键失误，不是击杀对手。",
          "status": "pass",
          "correction": null,
          "note": ""
        },
        {
          "id": "action",
          "original": [
            359.62,
            363.717
          ],
          "status": "revise",
          "correction": [
            359.62,
            363.717
          ],
          "note": ""
        }
      ]
    },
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
      "id": "coach-review-dashuai",
      "memo": "",
      "fields": [
        {
          "id": "speech-start",
          "original": 811.5,
          "status": "pass",
          "correction": null,
          "note": ""
        },
        {
          "id": "speech-end",
          "original": 812.9,
          "status": "pass",
          "correction": null,
          "note": ""
        },
        {
          "id": "player",
          "original": "大帅",
          "status": "pass",
          "correction": null,
          "note": ""
        },
        {
          "id": "statement",
          "original": "解说提到盾山在这里合体或保护；窗口应为大帅。只取这条明确的盾山分句，不把后续不明指代强行归给大帅。",
          "status": "pass",
          "correction": null,
          "note": ""
        },
        {
          "id": "action",
          "original": [
            812.372,
            816
          ],
          "status": "revise",
          "correction": [
            812.372,
            816
          ],
          "note": ""
        }
      ]
    },
    {
      "id": "mid-duel-changsheng-freeze",
      "memo": "",
      "fields": [
        {
          "id": "speech-start",
          "original": 559,
          "status": "pass",
          "correction": null,
          "note": ""
        },
        {
          "id": "speech-end",
          "original": 561.5,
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
          "original": "长生王昭君在蓝区临危不乱的关键冰冻；此句为官播回放点评，须将话语与更早的实时操作分别定位。",
          "status": "pass",
          "correction": null,
          "note": ""
        },
        {
          "id": "action",
          "original": [
            508.089,
            513.367
          ],
          "status": "revise",
          "correction": [
            508.089,
            513.367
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
      "id": "assembly-manual-Q09-T01",
      "memo": "",
      "fields": [
        {
          "id": "Q09-T01-range",
          "original": [
            1035.182,
            1037.494
          ],
          "status": "pass",
          "correction": null,
          "note": ""
        },
        {
          "id": "Q09-T01-meaning",
          "original": "指导者先提出使用扳手紧固的要求。",
          "status": "pass",
          "correction": null,
          "note": ""
        },
        {
          "id": "Q09-T02-range",
          "original": [
            1037.877,
            1038.465
          ],
          "status": "pass",
          "correction": null,
          "note": ""
        },
        {
          "id": "Q09-T02-meaning",
          "original": "第一次工具提醒之后、第二次追加提醒之前，已有扳手实际放入连接处。两处等价插入动作任一即可证明此前已用工具。",
          "status": "pass",
          "correction": null,
          "note": ""
        },
        {
          "id": "Q09-F1",
          "original": "第二次工具提醒之前已经出现扳手放入连接处的动作。",
          "status": "pass",
          "correction": null,
          "note": ""
        }
      ]
    },
    {
      "id": "assembly-manual-Q03-source-gap",
      "memo": "",
      "fields": [
        {
          "id": "Q03-T05-review",
          "original": [
            314.092,
            316.086
          ],
          "status": "revise",
          "correction": [
            312.248,
            317.807
          ],
          "note": "整个片段都看不到connect to the bottom，只能听到语音"
        }
      ]
    },
    {
      "id": "assembly-manual-Q06-source-gap",
      "memo": "",
      "fields": [
        {
          "id": "Q06-T05-review",
          "original": [
            777.71,
            783.569
          ],
          "status": "pass",
          "correction": null,
          "note": ""
        },
        {
          "id": "M07-03-review",
          "original": "原片画面足以指认指导所说的长侧面。",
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
      "id": "drum-av-repair-E1_C01",
      "memo": "",
      "fields": [
        {
          "id": "audible-onset",
          "original": [
            3.44,
            3.6
          ],
          "status": "pass",
          "correction": null,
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
      "id": "drum-av-repair-E1_C03",
      "memo": "",
      "fields": [
        {
          "id": "audible-onset",
          "original": [
            3.86,
            4.02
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
      "id": "drum-av-repair-E1_C09",
      "memo": "",
      "fields": [
        {
          "id": "audible-onset",
          "original": [
            5.51,
            5.67
          ],
          "status": "pass",
          "correction": null,
          "note": ""
        }
      ]
    },
    {
      "id": "drum-av-repair-E2_C01",
      "memo": "",
      "fields": [
        {
          "id": "audible-onset",
          "original": [
            26.91,
            27.07
          ],
          "status": "pass",
          "correction": null,
          "note": ""
        }
      ]
    },
    {
      "id": "drum-av-repair-E2_C03",
      "memo": "",
      "fields": [
        {
          "id": "audible-onset",
          "original": [
            27.78,
            27.94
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
      "id": "drum-av-repair-E2_C08",
      "memo": "",
      "fields": [
        {
          "id": "audible-onset",
          "original": [
            29.05,
            29.21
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
      "id": "drum-av-repair-E3_C02",
      "memo": "",
      "fields": [
        {
          "id": "audible-onset",
          "original": [
            34.01,
            34.17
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
      "id": "drum-av-repair-E3_C05",
      "memo": "",
      "fields": [
        {
          "id": "audible-onset",
          "original": [
            34.53,
            34.69
          ],
          "status": "pass",
          "correction": null,
          "note": ""
        }
      ]
    },
    {
      "id": "drum-av-repair-E3_C11",
      "memo": "",
      "fields": [
        {
          "id": "audible-onset",
          "original": [
            35.16,
            35.32
          ],
          "status": "pass",
          "correction": null,
          "note": ""
        }
      ]
    },
    {
      "id": "drum-av-repair-E4_C03",
      "memo": "",
      "fields": [
        {
          "id": "audible-onset",
          "original": [
            69.79,
            69.95
          ],
          "status": "pass",
          "correction": null,
          "note": ""
        }
      ]
    },
    {
      "id": "drum-av-repair-E4_C05",
      "memo": "",
      "fields": [
        {
          "id": "audible-onset",
          "original": [
            70.74,
            70.9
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
      "id": "drum-av-repair-E4_C10",
      "memo": "",
      "fields": [
        {
          "id": "audible-onset",
          "original": [
            72.68,
            72.84
          ],
          "status": "pass",
          "correction": null,
          "note": ""
        }
      ]
    },
    {
      "id": "drum-av-repair-E5_C01",
      "memo": "",
      "fields": [
        {
          "id": "audible-onset",
          "original": [
            78.42,
            78.58
          ],
          "status": "pass",
          "correction": null,
          "note": ""
        }
      ]
    },
    {
      "id": "drum-av-repair-E5_C02",
      "memo": "",
      "fields": [
        {
          "id": "audible-onset",
          "original": [
            78.58,
            78.74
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
      "id": "drum-av-repair-E5_C08",
      "memo": "",
      "fields": [
        {
          "id": "audible-onset",
          "original": [
            81.25,
            81.41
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
    "coach-review-zhongyi": {
      "action": {
        "before": [
          355,
          367
        ]
      }
    },
    "coach-review-dashuai": {
      "action": {
        "before": [
          808,
          816
        ]
      }
    },
    "mid-duel-changsheng-freeze": {
      "action": {
        "before": [
          504,
          517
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
