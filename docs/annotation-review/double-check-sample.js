window.CROSSCHECK_SAMPLE = {
  "version": "2026-12-07",
  "tasks": [
    {
      "slug": "coach-review",
      "name": "五路复盘",
      "clock": "轩染基准视角 / 发放后的官播音轨",
      "units": [
        {
          "id": "coach-review-xuanran",
          "title": "轩染闪现躲大",
          "type": "解说节点",
          "priority": false,
          "source": "structured-av.json · nodes/xuanran",
          "focus": "从「然后他立马……」至「达摩的一个大招」。",
          "media": [
            {
              "id": "coach-review-xuanran-speech",
              "kind": "audio",
              "label": "官播解说原声",
              "src": "media/coach-review-xuanran-speech.wav",
              "origin": 661,
              "offset": 0,
              "sourceName": "commentary.m4a",
              "focus": [
                665.6,
                669.7
              ],
              "end": 674
            },
            {
              "id": "coach-review-xuanran-action",
              "kind": "video",
              "label": "轩染视角 · 实际操作",
              "src": "media/coach-review-xuanran-action.mp4",
              "origin": 637,
              "offset": 0,
              "sourceName": "xuanran.mp4",
              "focus": [
                642.933,
                645.544
              ],
              "end": 658
            }
          ],
          "note": "既有听辨边界范围（起点 / 终点） 665.0–665.9 / 669.4–669.9 秒",
          "fields": [
            {
              "id": "speech-start",
              "label": "解说起点",
              "kind": "time",
              "value": 665.6,
              "player": "coach-review-xuanran-speech",
              "question": "首个属于该节点的话语从何时开始？"
            },
            {
              "id": "speech-end",
              "label": "解说终点",
              "kind": "time",
              "value": 669.7,
              "player": "coach-review-xuanran-speech",
              "question": "该节点完整语义在何时结束？"
            },
            {
              "id": "player",
              "label": "亮框对象",
              "value": "轩染",
              "question": "解说指向的选手是否正确？"
            },
            {
              "id": "statement",
              "label": "解说事实",
              "value": "轩染的夏洛特绕回、闪现躲达摩大招；不能把“他”指给其他选手。",
              "question": "听到的具体语义与现有事实是否一致？"
            },
            {
              "id": "action",
              "label": "画面操作及时间范围",
              "kind": "range",
              "value": [
                642.933,
                645.544
              ],
              "player": "coach-review-xuanran-action",
              "question": "该视角在这段范围内能否看到与解说对应的实际操作？"
            }
          ]
        },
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
          "id": "coach-review-changsheng",
          "title": "长生残局收割",
          "type": "解说节点",
          "priority": true,
          "source": "structured-av.json · nodes/changsheng",
          "focus": "确认上一句轩染与「然后接着就是长生过去」的分界，结束应包含「残局收割」。",
          "media": [
            {
              "id": "coach-review-changsheng-speech",
              "kind": "audio",
              "label": "官播解说原声",
              "src": "media/coach-review-changsheng-speech.wav",
              "origin": 701,
              "offset": 0,
              "sourceName": "commentary.m4a",
              "focus": [
                705.5,
                708.9
              ],
              "end": 713
            },
            {
              "id": "coach-review-changsheng-action",
              "kind": "video",
              "label": "长生视角 · 实际操作",
              "src": "media/coach-review-changsheng-action.mp4",
              "origin": 643,
              "offset": 0.3,
              "sourceName": "changsheng.mp4",
              "focus": [
                646,
                656
              ],
              "end": 659
            }
          ],
          "note": "既有听辨边界范围（起点 / 终点） 705.0–705.9 / 708.5–709.2 秒",
          "fields": [
            {
              "id": "speech-start",
              "label": "解说起点",
              "kind": "time",
              "value": 705.5,
              "player": "coach-review-changsheng-speech",
              "question": "首个属于该节点的话语从何时开始？"
            },
            {
              "id": "speech-end",
              "label": "解说终点",
              "kind": "time",
              "value": 708.9,
              "player": "coach-review-changsheng-speech",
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
              "value": "长生的不知火舞收割残局；话语在后续复盘，不能把操作发生时间写成话语时间。",
              "question": "听到的具体语义与现有事实是否一致？"
            },
            {
              "id": "action",
              "label": "画面操作及时间范围",
              "kind": "range",
              "value": [
                646,
                656
              ],
              "player": "coach-review-changsheng-action",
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
      "units": [
        {
          "id": "mid-duel-xiangyu-peel",
          "title": "向鱼火舞拆火",
          "type": "解说节点",
          "priority": true,
          "source": "structured-av.json · nodes/xiangyu-peel",
          "focus": "核对「就是因为火舞的拆火」的完整分句。",
          "media": [
            {
              "id": "mid-duel-xiangyu-peel-speech",
              "kind": "audio",
              "label": "官播解说原声",
              "src": "media/mid-duel-xiangyu-peel-speech.wav",
              "origin": 154,
              "offset": 0,
              "sourceName": "commentary.m4a",
              "focus": [
                158.8,
                160.5
              ],
              "end": 165
            },
            {
              "id": "mid-duel-xiangyu-peel-action",
              "kind": "video",
              "label": "向鱼视角 · 实际操作",
              "src": "media/mid-duel-xiangyu-peel-action.mp4",
              "origin": 148,
              "offset": 2,
              "sourceName": "xiangyu.mp4",
              "focus": [
                151,
                158
              ],
              "end": 161
            }
          ],
          "note": "既有听辨边界范围（起点 / 终点） 158.7–159.2 / 160.1–160.6 秒",
          "fields": [
            {
              "id": "speech-start",
              "label": "解说起点",
              "kind": "time",
              "value": 158.8,
              "player": "mid-duel-xiangyu-peel-speech",
              "question": "首个属于该节点的话语从何时开始？"
            },
            {
              "id": "speech-end",
              "label": "解说终点",
              "kind": "time",
              "value": 160.5,
              "player": "mid-duel-xiangyu-peel-speech",
              "question": "该节点完整语义在何时结束？"
            },
            {
              "id": "player",
              "label": "亮框对象",
              "value": "向鱼",
              "question": "解说指向的选手是否正确？"
            },
            {
              "id": "statement",
              "label": "解说事实",
              "value": "向鱼的火舞拆火，令王昭君未能及时接上控制。只取明确的火舞分句，不把前一句王昭君评价排除在其他正确额外高亮之外。",
              "question": "听到的具体语义与现有事实是否一致？"
            },
            {
              "id": "action",
              "label": "画面操作及时间范围",
              "kind": "range",
              "value": [
                151,
                158
              ],
              "player": "mid-duel-xiangyu-peel-action",
              "question": "该视角在这段范围内能否看到与解说对应的实际操作？"
            }
          ]
        },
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
          "id": "mid-duel-xiangyu-entry",
          "title": "向鱼卡深位并切入",
          "type": "解说节点",
          "priority": false,
          "source": "structured-av.json · nodes/xiangyu-entry",
          "focus": "从「向鱼卡得很深」听到「火舞来了」，核对向鱼从深位站位到实际切入的操作。",
          "media": [
            {
              "id": "mid-duel-xiangyu-entry-speech",
              "kind": "audio",
              "label": "官播解说原声",
              "src": "media/mid-duel-xiangyu-entry-speech.wav",
              "origin": 697,
              "offset": 0,
              "sourceName": "commentary.m4a",
              "focus": [
                701.3,
                705.392
              ],
              "end": 710
            },
            {
              "id": "mid-duel-xiangyu-entry-action",
              "kind": "video",
              "label": "向鱼视角 · 实际操作",
              "src": "media/mid-duel-xiangyu-entry-action.mp4",
              "origin": 696,
              "offset": 2,
              "sourceName": "xiangyu.mp4",
              "focus": [
                699,
                708.738
              ],
              "end": 713
            }
          ],
          "note": "人工复核后的完整解说区间为 701.3–705.392 秒。",
          "fields": [
            {
              "id": "speech-start",
              "label": "解说起点",
              "kind": "time",
              "value": 701.3,
              "player": "mid-duel-xiangyu-entry-speech",
              "question": "首个属于该节点的话语从何时开始？"
            },
            {
              "id": "speech-end",
              "label": "解说终点",
              "kind": "time",
              "value": 705.392,
              "player": "mid-duel-xiangyu-entry-speech",
              "question": "该节点完整语义在何时结束？"
            },
            {
              "id": "player",
              "label": "亮框对象",
              "value": "向鱼",
              "question": "解说指向的选手是否正确？"
            },
            {
              "id": "statement",
              "label": "解说事实",
              "value": "向鱼的不知火舞先卡在深位，随后进场。",
              "question": "听到的具体语义与现有事实是否一致？"
            },
            {
              "id": "action",
              "label": "画面操作及时间范围",
              "kind": "range",
              "value": [
                699,
                708.738
              ],
              "player": "mid-duel-xiangyu-entry-action",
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
      "units": [
        {
          "id": "assembly-manual-Q01-T03",
          "title": "Q01 · 底层托盘提醒",
          "type": "装配核对",
          "priority": true,
          "source": "HoloAssist · z057-june-28-22-rashult_assemble",
          "focus": "听清底层托盘提醒，并核对它是否对应这时的另一次拿盘。",
          "media": [
            {
              "id": "assembly-manual-Q01-T03-recording",
              "kind": "video",
              "label": "装配原片 · 声画",
              "src": "media/assembly-manual-Q01-T03-recording.mp4",
              "origin": 565,
              "offset": 0,
              "sourceName": "recording.mp4",
              "focus": [
                571.747,
                574.5
              ],
              "end": 579
            }
          ],
          "question": {
            "id": "Q01",
            "title": "返工的起因",
            "text": "托盘安装过程中，指导者要求撤下已经装上的托盘，并追溯之前的选择。请还原原先选件、附近另一次取托盘、这次返工要求及后续处理之间的关系。哪一个早先过程能够解释返工？说明你的证据能追溯到什么程度，不要直接用时间最近的拿取动作代替起因。"
          },
          "evidence": {
            "279": {
              "modality": "语音",
              "range": [
                571.747,
                574.5
              ],
              "player": "assembly-manual-Q01-T03-recording",
              "attributes": [
                [
                  "原转录",
                  "Please make sure that is the bottom shelf."
                ],
                [
                  "这句针对的事件",
                  "#557"
                ]
              ]
            },
            "557": {
              "modality": "画面",
              "range": [
                570.564,
                572.329
              ],
              "player": "assembly-manual-Q01-T03-recording",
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
                  "Wrong Action, corrected by instructor verbally"
                ],
                [
                  "纠错说明",
                  "The student should grab the bottom grid_tray."
                ],
                [
                  "对应纠正事件",
                  "#279"
                ]
              ]
            }
          },
          "fields": [
            {
              "id": "Q01-T03-range",
              "label": "Q01-T03 · 时间区间",
              "kind": "range",
              "value": [
                571.747,
                574.5
              ],
              "player": "assembly-manual-Q01-T03-recording",
              "question": "该事件的起止边界是否覆盖实际口头指导？",
              "evidence": [
                279
              ],
              "alternates": []
            },
            {
              "id": "Q01-T03-meaning",
              "label": "Q01-T03 · 事件内容",
              "value": "原Conversation279对557的即时选件提醒。",
              "question": "实际声画是否支持该事件描述及对象？",
              "evidence": [
                557,
                279
              ]
            },
            {
              "id": "Q01-F2",
              "label": "Q01-F2 · 关联事实",
              "value": "约571秒附近另一次拿盘有其独立的确认底层托盘提醒。",
              "question": "对照下方各片段，判断原片是否支持这个事实。",
              "evidence": [
                557,
                279
              ]
            }
          ],
          "note": "早先的自动转写与数据集原转录有出入。请听原声核对，听不清可选「不确定」。"
        },
        {
          "id": "assembly-manual-Q01-T04",
          "title": "Q01 · 撤下已装托盘",
          "type": "装配核对",
          "priority": true,
          "source": "HoloAssist · z057-june-28-22-rashult_assemble",
          "focus": "对照早先选盘、附近另一次拿盘、返工指导和后续拆盘，核对指导所指的对象。",
          "media": [
            {
              "id": "assembly-manual-Q01-T04-recording",
              "kind": "video",
              "label": "装配原片 · 声画",
              "src": "media/assembly-manual-Q01-T04-recording.mp4",
              "origin": 569,
              "offset": 0,
              "sourceName": "recording.mp4",
              "focus": [
                577.347,
                581.5
              ],
              "end": 591
            },
            {
              "id": "assembly-manual-Q01-T04-early",
              "kind": "video",
              "label": "早先选盘",
              "src": "media/assembly-manual-Q01-T04-early.mp4",
              "origin": 445,
              "offset": 0,
              "sourceName": "recording.mp4",
              "focus": [
                450.012,
                450.953
              ],
              "end": 457
            },
            {
              "id": "assembly-manual-Q01-T04-removal",
              "kind": "video",
              "label": "实际拆离托盘",
              "src": "media/assembly-manual-Q01-T04-removal.mp4",
              "origin": 604,
              "offset": 0,
              "sourceName": "recording.mp4",
              "focus": [
                607.71,
                608.971
              ],
              "end": 613
            }
          ],
          "question": {
            "id": "Q01",
            "title": "返工的起因",
            "text": "托盘安装过程中，指导者要求撤下已经装上的托盘，并追溯之前的选择。请还原原先选件、附近另一次取托盘、这次返工要求及后续处理之间的关系。哪一个早先过程能够解释返工？说明你的证据能追溯到什么程度，不要直接用时间最近的拿取动作代替起因。"
          },
          "evidence": {
            "221": {
              "modality": "画面",
              "range": [
                450.012,
                450.953
              ],
              "player": "assembly-manual-Q01-T04-early",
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
                  "Wrong Action, corrected by instructor verbally"
                ],
                [
                  "纠错说明",
                  "The student should choose the bottom grid_tray."
                ],
                [
                  "对应纠正事件",
                  "#281"
                ]
              ]
            },
            "279": {
              "modality": "语音",
              "range": [
                571.747,
                574.5
              ],
              "player": "assembly-manual-Q01-T04-recording",
              "attributes": [
                [
                  "原转录",
                  "Please make sure that is the bottom shelf."
                ],
                [
                  "这句针对的事件",
                  "#557"
                ]
              ]
            },
            "281": {
              "modality": "语音",
              "range": [
                577.347,
                581.5
              ],
              "player": "assembly-manual-Q01-T04-recording",
              "attributes": [
                [
                  "原转录",
                  "You did not take the bottom shelf, please unscrew the current one. You used the wrong before."
                ],
                [
                  "这句针对的事件",
                  "#221"
                ]
              ]
            },
            "285": {
              "modality": "画面",
              "range": [
                580.296,
                582.455
              ],
              "player": "assembly-manual-Q01-T04-recording",
              "attributes": [
                [
                  "动作",
                  "unscrew"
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
            },
            "287": {
              "modality": "画面",
              "range": [
                584.495,
                586.214
              ],
              "player": "assembly-manual-Q01-T04-recording",
              "attributes": [
                [
                  "动作",
                  "unscrew"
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
            },
            "301": {
              "modality": "画面",
              "range": [
                607.71,
                608.971
              ],
              "player": "assembly-manual-Q01-T04-removal",
              "attributes": [
                [
                  "动作",
                  "disassemble"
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
            "557": {
              "modality": "画面",
              "range": [
                570.564,
                572.329
              ],
              "player": "assembly-manual-Q01-T04-recording",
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
                  "Wrong Action, corrected by instructor verbally"
                ],
                [
                  "纠错说明",
                  "The student should grab the bottom grid_tray."
                ],
                [
                  "对应纠正事件",
                  "#279"
                ]
              ]
            }
          },
          "fields": [
            {
              "id": "Q01-T04-range",
              "label": "Q01-T04 · 时间区间",
              "kind": "range",
              "value": [
                577.347,
                581.5
              ],
              "player": "assembly-manual-Q01-T04-recording",
              "question": "该事件的起止边界是否覆盖实际口头指导？",
              "evidence": [
                281
              ],
              "alternates": []
            },
            {
              "id": "Q01-T04-meaning",
              "label": "Q01-T04 · 事件内容",
              "value": "原Conversation281追溯221并要求拧下当前托盘。",
              "question": "实际声画是否支持该事件描述及对象？",
              "evidence": [
                221,
                557,
                279,
                281
              ]
            },
            {
              "id": "Q01-F1",
              "label": "Q01-F1 · 关联事实",
              "value": "已装托盘的返工关联到约450秒的早先选件过程。",
              "question": "对照下方各片段，判断原片是否支持这个事实。",
              "evidence": [
                221,
                557,
                279,
                281
              ]
            },
            {
              "id": "Q01-F3",
              "label": "Q01-F3 · 关联事实",
              "value": "返工要求撤下的是此前已经装上的当前托盘。",
              "question": "对照下方各片段，判断原片是否支持这个事实。",
              "evidence": [
                281,
                285,
                287,
                301
              ]
            }
          ],
          "note": "早先的自动转写与数据集原转录有出入。请听原声核对，听不清可选「不确定」。"
        },
        {
          "id": "assembly-manual-Q02-T04",
          "title": "Q02 · 拆开、翻转、对齐",
          "type": "装配核对",
          "priority": false,
          "source": "HoloAssist · z057-june-28-22-rashult_assemble",
          "focus": "先看首次翻转，再对照上方半框的纠正指令，依次核对拆开、翻转和对齐。",
          "media": [
            {
              "id": "assembly-manual-Q02-T04-recording",
              "kind": "video",
              "label": "装配原片 · 声画",
              "src": "media/assembly-manual-Q02-T04-recording.mp4",
              "origin": 41,
              "offset": 0,
              "sourceName": "recording.mp4",
              "focus": [
                62.031,
                68.09
              ],
              "end": 79
            }
          ],
          "question": {
            "id": "Q02",
            "title": "侧框的反复调整",
            "text": "侧框组装初期，操作者调整过部件后，为什么又被要求拆开重接？请将几次关键指导与实际动作按顺序对应，说明需要检查的是部件之间怎样的位置关系。区分画面朝向改变与部件自身关系改变。"
          },
          "evidence": {
            "21": {
              "modality": "语音",
              "range": [
                44.635,
                54.677
              ],
              "player": "assembly-manual-Q02-T04-recording",
              "attributes": [
                [
                  "原转录",
                  "Please, flip the bottom brackets such that the middle bars between the brackets are at both ends of the side bracket."
                ],
                [
                  "这句针对的事件",
                  "#20"
                ]
              ]
            },
            "22": {
              "modality": "画面",
              "range": [
                46.18,
                50.18
              ],
              "player": "assembly-manual-Q02-T04-recording",
              "attributes": [
                [
                  "动作",
                  "rotate"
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
            "24": {
              "modality": "画面",
              "range": [
                50.3,
                61.572
              ],
              "player": "assembly-manual-Q02-T04-recording",
              "attributes": [
                [
                  "动作",
                  "hold"
                ],
                [
                  "对象",
                  "half_frame"
                ],
                [
                  "动作判定",
                  "Wrong Action, corrected by instructor verbally"
                ],
                [
                  "纠错说明",
                  "The student should make sure that the middle bar is at the end"
                ],
                [
                  "对应纠正事件",
                  "#26"
                ]
              ]
            },
            "26": {
              "modality": "语音",
              "range": [
                59.612,
                66.741
              ],
              "player": "assembly-manual-Q02-T04-recording",
              "attributes": [
                [
                  "原转录",
                  "The upper one, in your hand, please disconnect it. Flip it such that the middle bar is at the end."
                ],
                [
                  "这句针对的事件",
                  "#24"
                ]
              ]
            },
            "27": {
              "modality": "画面",
              "range": [
                62.031,
                63.147
              ],
              "player": "assembly-manual-Q02-T04-recording",
              "attributes": [
                [
                  "动作",
                  "disassemble"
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
            "28": {
              "modality": "画面",
              "range": [
                63.171,
                65.73
              ],
              "player": "assembly-manual-Q02-T04-recording",
              "attributes": [
                [
                  "动作",
                  "rotate"
                ],
                [
                  "对象",
                  "leg"
                ],
                [
                  "动作判定",
                  "Correct Action"
                ]
              ]
            },
            "29": {
              "modality": "画面",
              "range": [
                65.778,
                68.09
              ],
              "player": "assembly-manual-Q02-T04-recording",
              "attributes": [
                [
                  "动作",
                  "align"
                ],
                [
                  "对象",
                  "leg"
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
              "id": "Q02-T04-range",
              "label": "Q02-T04 · 时间区间",
              "kind": "range",
              "value": [
                62.031,
                68.09
              ],
              "player": "assembly-manual-Q02-T04-recording",
              "question": "该事件的起止边界是否覆盖实际可见动作？",
              "evidence": [
                27,
                28,
                29
              ],
              "alternates": []
            },
            {
              "id": "Q02-T04-27",
              "label": "子动作 #27",
              "kind": "range",
              "value": [
                62.031,
                63.147
              ],
              "player": "assembly-manual-Q02-T04-recording",
              "question": "核对这个子动作的起止边界。",
              "evidence": [
                27
              ]
            },
            {
              "id": "Q02-T04-28",
              "label": "子动作 #28",
              "kind": "range",
              "value": [
                63.171,
                65.73
              ],
              "player": "assembly-manual-Q02-T04-recording",
              "question": "核对这个子动作的起止边界。",
              "evidence": [
                28
              ]
            },
            {
              "id": "Q02-T04-29",
              "label": "子动作 #29",
              "kind": "range",
              "value": [
                65.778,
                68.09
              ],
              "player": "assembly-manual-Q02-T04-recording",
              "question": "核对这个子动作的起止边界。",
              "evidence": [
                29
              ]
            },
            {
              "id": "Q02-T04-meaning",
              "label": "Q02-T04 · 事件内容",
              "value": "后一次指导之后，操作者拆开部件、翻转并重新对齐，作为同一次连续调整响应。",
              "question": "实际声画是否支持该事件描述及对象？",
              "evidence": [
                24,
                26,
                27,
                28,
                29
              ]
            },
            {
              "id": "Q02-F1",
              "label": "Q02-F1 · 关联事实",
              "value": "首次翻转后仍发生了后续拆开、再翻转的调整。",
              "question": "对照下方各片段，判断原片是否支持这个事实。",
              "evidence": [
                21,
                22,
                24,
                26,
                27,
                28,
                29
              ]
            }
          ]
        },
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
          "id": "assembly-manual-Q09-T03",
          "title": "Q09 · 追加提醒与第二把扳手",
          "type": "装配核对",
          "priority": false,
          "source": "HoloAssist · z057-june-28-22-rashult_assemble",
          "focus": "比较两次提醒的措辞，并查看追加提醒后是否拿取并放入第二把扳手。",
          "media": [
            {
              "id": "assembly-manual-Q09-T03-recording",
              "kind": "video",
              "label": "装配原片 · 声画",
              "src": "media/assembly-manual-Q09-T03-recording.mp4",
              "origin": 1033,
              "offset": 0,
              "sourceName": "recording.mp4",
              "focus": [
                1044.982,
                1052.049
              ],
              "end": 1056
            }
          ],
          "question": {
            "id": "Q09",
            "title": "轮子紧固的追加要求",
            "text": "轮子紧固阶段，指导者先提出工具要求，后来又补充提醒。第二次相较第一次新增了什么？请对照提醒前、两次提醒之间和提醒后的实际工具动作，不要将所有情况概括成“应该使用工具”。"
          },
          "evidence": {
            "519": {
              "modality": "语音",
              "range": [
                1035.182,
                1037.494
              ],
              "player": "assembly-manual-Q09-T03-recording",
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
              "player": "assembly-manual-Q09-T03-recording",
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
            "523": {
              "modality": "画面",
              "range": [
                1041.825,
                1043.959
              ],
              "player": "assembly-manual-Q09-T03-recording",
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
                  "Wrong Action, corrected by instructor verbally"
                ],
                [
                  "纠错说明",
                  "The student should take both wrenches."
                ],
                [
                  "对应纠正事件",
                  "#524"
                ]
              ]
            },
            "524": {
              "modality": "语音",
              "range": [
                1044.982,
                1046.918
              ],
              "player": "assembly-manual-Q09-T03-recording",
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
            "526": {
              "modality": "画面",
              "range": [
                1047.022,
                1048.722
              ],
              "player": "assembly-manual-Q09-T03-recording",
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
            "760": {
              "modality": "画面",
              "range": [
                1048.746,
                1052.049
              ],
              "player": "assembly-manual-Q09-T03-recording",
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
              "id": "Q09-T03-range",
              "label": "Q09-T03 · 时间区间",
              "kind": "range",
              "value": [
                1044.982,
                1046.918
              ],
              "player": "assembly-manual-Q09-T03-recording",
              "question": "该事件的起止边界是否覆盖实际口头指导？",
              "evidence": [
                524
              ],
              "alternates": []
            },
            {
              "id": "Q09-T03-meaning",
              "label": "Q09-T03 · 事件内容",
              "value": "追加要求明确为拿两把扳手。",
              "question": "实际声画是否支持该事件描述及对象？",
              "evidence": [
                519,
                523,
                524
              ]
            },
            {
              "id": "Q09-T04-range",
              "label": "Q09-T04 · 时间区间",
              "kind": "range",
              "value": [
                1047.022,
                1052.049
              ],
              "player": "assembly-manual-Q09-T03-recording",
              "question": "该事件的起止边界是否覆盖实际可见动作？",
              "evidence": [
                526,
                760
              ],
              "alternates": []
            },
            {
              "id": "Q09-T04-meaning",
              "label": "Q09-T04 · 事件内容",
              "value": "第二次要求两把扳手之后，操作者补取另一把扳手并放入连接处，作为连续工具响应。",
              "question": "实际声画是否支持该事件描述及对象？",
              "evidence": [
                522,
                523,
                524,
                526,
                760
              ]
            },
            {
              "id": "Q09-F2",
              "label": "Q09-F2 · 关联事实",
              "value": "第二次追加要求是拿两把扳手。",
              "question": "对照下方各片段，判断原片是否支持这个事实。",
              "evidence": [
                519,
                523,
                524
              ]
            },
            {
              "id": "Q09-F3",
              "label": "Q09-F3 · 关联事实",
              "value": "追加提醒之后操作者拿取了另一把扳手。",
              "question": "对照下方各片段，判断原片是否支持这个事实。",
              "evidence": [
                522,
                524,
                526
              ]
            },
            {
              "id": "Q09-F4",
              "label": "Q09-F4 · 关联事实",
              "value": "拿取后的另一把扳手被放入相关连接处。",
              "question": "对照下方各片段，判断原片是否支持这个事实。",
              "evidence": [
                526,
                760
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
          "id": "assembly-manual-Q07-source-gap",
          "title": "Q07 · 对齐和插入是否为同一轮",
          "type": "补审",
          "priority": false,
          "source": "HoloAssist · z057-june-28-22-rashult_assemble",
          "focus": "原数据分别标了对齐螺丝和插入螺丝，两处的纠正说明都要求先装支架。",
          "media": [
            {
              "id": "assembly-manual-Q07-source-gap-recording",
              "kind": "video",
              "label": "装配原片 · 声画",
              "src": "media/assembly-manual-Q07-source-gap-recording.mp4",
              "origin": 949,
              "offset": 0,
              "sourceName": "recording.mp4",
              "focus": [
                951.792,
                954.625
              ],
              "end": 963
            }
          ],
          "question": {
            "id": "Q07",
            "title": "同类问题是否重现",
            "text": "比较首个托盘与后续托盘固定时的操作，是否有同类问题重现？请给出处理前后的证据，区分相隔较远的独立出现与同一轮内连续的动作，说明判断依据。"
          },
          "evidence": {
            "473": {
              "modality": "画面",
              "range": [
                954.669,
                955.731
              ],
              "player": "assembly-manual-Q07-source-gap-recording",
              "attributes": [
                [
                  "动作",
                  "grab"
                ],
                [
                  "对象",
                  "bracket"
                ],
                [
                  "动作判定",
                  "Correct Action"
                ]
              ]
            },
            "731": {
              "modality": "画面",
              "range": [
                953.095,
                954.625
              ],
              "player": "assembly-manual-Q07-source-gap-recording",
              "attributes": [
                [
                  "动作",
                  "insert"
                ],
                [
                  "对象",
                  "screw"
                ],
                [
                  "动作判定",
                  "Wrong Action, corrected by student"
                ],
                [
                  "纠错说明",
                  "The student should put bracket first."
                ]
              ]
            },
            "732": {
              "modality": "画面",
              "range": [
                951.792,
                953.066
              ],
              "player": "assembly-manual-Q07-source-gap-recording",
              "attributes": [
                [
                  "动作",
                  "align"
                ],
                [
                  "对象",
                  "screw"
                ],
                [
                  "动作判定",
                  "Wrong Action, corrected by student"
                ],
                [
                  "纠错说明",
                  "The student should put bracket first."
                ]
              ]
            }
          },
          "fields": [
            {
              "id": "Q07-T03-review",
              "label": "Q07-T03、Q07-F4、M08-03 · 同一轮尝试",
              "kind": "range",
              "value": [
                951.792,
                954.625
              ],
              "question": "对齐和插入是否针对同一处连接，适合合算一轮？如果中途换了连接点或出现了另一轮操作，请说明。",
              "evidence": [
                732,
                731,
                473
              ],
              "player": "assembly-manual-Q07-source-gap-recording"
            }
          ]
        },
        {
          "id": "assembly-manual-Q08-source-gap",
          "title": "Q08 · 装好与口头干预的证据",
          "type": "补审",
          "priority": false,
          "source": "HoloAssist · z057-june-28-22-rashult_assemble",
          "focus": "原数据在两次掉落之间标为 assemble。画面是否足以证明装妥，以及这轮是否有口头干预，需要看听原片。",
          "media": [
            {
              "id": "assembly-manual-Q08-source-gap-recording",
              "kind": "video",
              "label": "装配原片 · 声画",
              "src": "media/assembly-manual-Q08-source-gap-recording.mp4",
              "origin": 634,
              "offset": 0,
              "sourceName": "recording.mp4",
              "focus": [
                637.2,
                644.602
              ],
              "end": 651
            }
          ],
          "question": {
            "id": "Q08",
            "title": "中断与恢复的动作链",
            "text": "首个托盘的支架安装中，有一段操作反复中断。请还原相关部件发生了什么、操作者如何恢复、恢复尝试是否再次中断，以及是否有可核实的口头干预。哪些画面只能证明尝试，不能证明已经装妥？"
          },
          "evidence": {
            "315": {
              "modality": "画面",
              "range": [
                637.2,
                638.9
              ],
              "player": "assembly-manual-Q08-source-gap-recording",
              "attributes": [
                [
                  "动作",
                  "drop"
                ],
                [
                  "对象",
                  "bracket"
                ],
                [
                  "动作判定",
                  "Wrong Action, corrected by student"
                ],
                [
                  "纠错说明",
                  "The student accidentally drop the bracket ."
                ]
              ]
            },
            "316": {
              "modality": "画面",
              "range": [
                638.935,
                639.835
              ],
              "player": "assembly-manual-Q08-source-gap-recording",
              "attributes": [
                [
                  "动作",
                  "grab"
                ],
                [
                  "对象",
                  "bracket"
                ],
                [
                  "动作判定",
                  "Correct Action"
                ]
              ]
            },
            "317": {
              "modality": "画面",
              "range": [
                639.864,
                643.443
              ],
              "player": "assembly-manual-Q08-source-gap-recording",
              "attributes": [
                [
                  "动作",
                  "assemble"
                ],
                [
                  "对象",
                  "bracket"
                ],
                [
                  "动作判定",
                  "Correct Action"
                ]
              ]
            },
            "318": {
              "modality": "画面",
              "range": [
                643.463,
                644.008
              ],
              "player": "assembly-manual-Q08-source-gap-recording",
              "attributes": [
                [
                  "动作",
                  "drop"
                ],
                [
                  "对象",
                  "bracket"
                ],
                [
                  "动作判定",
                  "Wrong Action, corrected by student"
                ],
                [
                  "纠错说明",
                  "The student accidentally drop the bracket to the table."
                ]
              ]
            },
            "319": {
              "modality": "画面",
              "range": [
                644.022,
                644.602
              ],
              "player": "assembly-manual-Q08-source-gap-recording",
              "attributes": [
                [
                  "动作",
                  "grab"
                ],
                [
                  "对象",
                  "bracket"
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
              "id": "Q08-F3-review",
              "label": "Q08-F3、M08-04 · 安装状态",
              "value": "两次掉落之间能确认重新安装的尝试，装妥状态仍需画面支持。",
              "question": "第二次掉落前，支架是否已固定到位？如果画面能确认，请写下时码及可见依据。",
              "evidence": [
                315,
                316,
                317,
                318,
                319
              ]
            },
            {
              "id": "Q08-speech-review",
              "label": "Q08 原题 · 口头干预",
              "value": "这段动作链暂未确认对应的口头干预。",
              "question": "请播放整段并听原声。有针对掉落或恢复的口头指导时，请记录原话和时码。听不清可选「不确定」。",
              "evidence": []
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
          "id": "drum-av-repair-E1_C04",
          "group": "E1",
          "title": "E1_C04 · 4.150 秒",
          "type": "击打听辨",
          "source": "event_checklist_50.json · E1_C04",
          "focus": "中央军鼓主拍",
          "media": [
            {
              "id": "drum-av-repair-E1_C04",
              "kind": "audio",
              "label": "±80 ms 标注区间",
              "src": "media/drum-av-repair-E1_C04.wav",
              "origin": 4.07,
              "offset": 0,
              "sourceName": "参考原声",
              "focus": [
                4.07,
                4.23
              ],
              "end": 4.23,
              "windowOnly": true
            }
          ],
          "fields": [
            {
              "id": "audible-onset",
              "kind": "listening",
              "label": "区间内是否听到起音",
              "value": [
                4.07,
                4.23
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
          "id": "drum-av-repair-E1_C05",
          "group": "E1",
          "title": "E1_C05 · 4.370 秒",
          "type": "击打听辨",
          "source": "event_checklist_50.json · E1_C05",
          "focus": "第3次右棒军鼓重拍+右镲",
          "media": [
            {
              "id": "drum-av-repair-E1_C05",
              "kind": "audio",
              "label": "±80 ms 标注区间",
              "src": "media/drum-av-repair-E1_C05.wav",
              "origin": 4.29,
              "offset": 0,
              "sourceName": "参考原声",
              "focus": [
                4.29,
                4.45
              ],
              "end": 4.45,
              "windowOnly": true
            }
          ],
          "fields": [
            {
              "id": "audible-onset",
              "kind": "listening",
              "label": "区间内是否听到起音",
              "value": [
                4.29,
                4.45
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
          "id": "drum-av-repair-E1_C07",
          "group": "E1",
          "title": "E1_C07 · 4.990 秒",
          "type": "击打听辨",
          "source": "event_checklist_50.json · E1_C07",
          "focus": "中央军鼓强重音",
          "media": [
            {
              "id": "drum-av-repair-E1_C07",
              "kind": "audio",
              "label": "±80 ms 标注区间",
              "src": "media/drum-av-repair-E1_C07.wav",
              "origin": 4.91,
              "offset": 0,
              "sourceName": "参考原声",
              "focus": [
                4.91,
                5.07
              ],
              "end": 5.07,
              "windowOnly": true
            }
          ],
          "fields": [
            {
              "id": "audible-onset",
              "kind": "listening",
              "label": "区间内是否听到起音",
              "value": [
                4.91,
                5.07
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
          "id": "drum-av-repair-E1_C08",
          "group": "E1",
          "title": "E1_C08 · 5.190 秒",
          "type": "击打听辨",
          "source": "event_checklist_50.json · E1_C08",
          "focus": "第5次右棒军鼓重拍+右镲",
          "media": [
            {
              "id": "drum-av-repair-E1_C08",
              "kind": "audio",
              "label": "±80 ms 标注区间",
              "src": "media/drum-av-repair-E1_C08.wav",
              "origin": 5.11,
              "offset": 0,
              "sourceName": "参考原声",
              "focus": [
                5.11,
                5.27
              ],
              "end": 5.27,
              "windowOnly": true
            }
          ],
          "fields": [
            {
              "id": "audible-onset",
              "kind": "listening",
              "label": "区间内是否听到起音",
              "value": [
                5.11,
                5.27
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
          "id": "drum-av-repair-E1_C10",
          "group": "E1",
          "title": "E1_C10 · 6.020 秒",
          "type": "击打听辨",
          "source": "event_checklist_50.json · E1_C10",
          "focus": "第7次右棒军鼓重拍+右镲",
          "media": [
            {
              "id": "drum-av-repair-E1_C10",
              "kind": "audio",
              "label": "±80 ms 标注区间",
              "src": "media/drum-av-repair-E1_C10.wav",
              "origin": 5.94,
              "offset": 0,
              "sourceName": "参考原声",
              "focus": [
                5.94,
                6.1
              ],
              "end": 6.1,
              "windowOnly": true
            }
          ],
          "fields": [
            {
              "id": "audible-onset",
              "kind": "listening",
              "label": "区间内是否听到起音",
              "value": [
                5.94,
                6.1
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
          "id": "drum-av-repair-E2_C02",
          "group": "E2",
          "title": "E2_C02 · 27.420 秒",
          "type": "击打听辨",
          "source": "event_checklist_50.json · E2_C02",
          "focus": "+0.36s起手后军鼓重击",
          "media": [
            {
              "id": "drum-av-repair-E2_C02",
              "kind": "audio",
              "label": "±80 ms 标注区间",
              "src": "media/drum-av-repair-E2_C02.wav",
              "origin": 27.34,
              "offset": 0,
              "sourceName": "参考原声",
              "focus": [
                27.34,
                27.5
              ],
              "end": 27.5,
              "windowOnly": true
            }
          ],
          "fields": [
            {
              "id": "audible-onset",
              "kind": "listening",
              "label": "区间内是否听到起音",
              "value": [
                27.34,
                27.5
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
          "id": "drum-av-repair-E2_C04",
          "group": "E2",
          "title": "E2_C04 · 28.140 秒",
          "type": "击打听辨",
          "source": "event_checklist_50.json · E2_C04",
          "focus": "右侧踩镲/镲片重音",
          "media": [
            {
              "id": "drum-av-repair-E2_C04",
              "kind": "audio",
              "label": "±80 ms 标注区间",
              "src": "media/drum-av-repair-E2_C04.wav",
              "origin": 28.06,
              "offset": 0,
              "sourceName": "参考原声",
              "focus": [
                28.06,
                28.22
              ],
              "end": 28.22,
              "windowOnly": true
            }
          ],
          "fields": [
            {
              "id": "audible-onset",
              "kind": "listening",
              "label": "区间内是否听到起音",
              "value": [
                28.06,
                28.22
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
          "id": "drum-av-repair-E2_C05",
          "group": "E2",
          "title": "E2_C05 · 28.340 秒",
          "type": "击打听辨",
          "source": "event_checklist_50.json · E2_C05",
          "focus": "+1.32s高举后军鼓重击",
          "media": [
            {
              "id": "drum-av-repair-E2_C05",
              "kind": "audio",
              "label": "±80 ms 标注区间",
              "src": "media/drum-av-repair-E2_C05.wav",
              "origin": 28.26,
              "offset": 0,
              "sourceName": "参考原声",
              "focus": [
                28.26,
                28.42
              ],
              "end": 28.42,
              "windowOnly": true
            }
          ],
          "fields": [
            {
              "id": "audible-onset",
              "kind": "listening",
              "label": "区间内是否听到起音",
              "value": [
                28.26,
                28.42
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
          "id": "drum-av-repair-E2_C06",
          "group": "E2",
          "title": "E2_C06 · 28.710 秒",
          "type": "击打听辨",
          "source": "event_checklist_50.json · E2_C06",
          "focus": "+1.69s高举后军鼓重击",
          "media": [
            {
              "id": "drum-av-repair-E2_C06",
              "kind": "audio",
              "label": "±80 ms 标注区间",
              "src": "media/drum-av-repair-E2_C06.wav",
              "origin": 28.63,
              "offset": 0,
              "sourceName": "参考原声",
              "focus": [
                28.63,
                28.79
              ],
              "end": 28.79,
              "windowOnly": true
            }
          ],
          "fields": [
            {
              "id": "audible-onset",
              "kind": "listening",
              "label": "区间内是否听到起音",
              "value": [
                28.63,
                28.79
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
          "id": "drum-av-repair-E2_C09",
          "group": "E2",
          "title": "E2_C09 · 29.550 秒",
          "type": "击打听辨",
          "source": "event_checklist_50.json · E2_C09",
          "focus": "+2.54s高举后军鼓重击",
          "media": [
            {
              "id": "drum-av-repair-E2_C09",
              "kind": "audio",
              "label": "±80 ms 标注区间",
              "src": "media/drum-av-repair-E2_C09.wav",
              "origin": 29.47,
              "offset": 0,
              "sourceName": "参考原声",
              "focus": [
                29.47,
                29.63
              ],
              "end": 29.63,
              "windowOnly": true
            }
          ],
          "fields": [
            {
              "id": "audible-onset",
              "kind": "listening",
              "label": "区间内是否听到起音",
              "value": [
                29.47,
                29.63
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
          "id": "drum-av-repair-E3_C10",
          "group": "E3",
          "title": "E3_C10 · 33.810 秒",
          "type": "击打听辨",
          "source": "event_checklist_50.json · E3_C10",
          "focus": "段首军鼓击打",
          "media": [
            {
              "id": "drum-av-repair-E3_C10",
              "kind": "audio",
              "label": "复听区间",
              "src": "media/drum-av-repair-E3_C10.wav",
              "origin": 33.76,
              "offset": 0,
              "sourceName": "参考原声",
              "focus": [
                33.76,
                33.88
              ],
              "end": 33.88,
              "windowOnly": true
            }
          ],
          "fields": [
            {
              "id": "audible-onset",
              "kind": "listening",
              "label": "区间内是否听到起音",
              "value": [
                33.73,
                33.89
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
          "id": "drum-av-repair-E3_C04",
          "group": "E3",
          "title": "E3_C04 · 34.410 秒",
          "type": "击打听辨",
          "source": "event_checklist_50.json · E3_C04",
          "focus": "军鼓+右镲",
          "media": [
            {
              "id": "drum-av-repair-E3_C04",
              "kind": "audio",
              "label": "±80 ms 标注区间",
              "src": "media/drum-av-repair-E3_C04.wav",
              "origin": 34.33,
              "offset": 0,
              "sourceName": "参考原声",
              "focus": [
                34.33,
                34.49
              ],
              "end": 34.49,
              "windowOnly": true
            }
          ],
          "fields": [
            {
              "id": "audible-onset",
              "kind": "listening",
              "label": "区间内是否听到起音",
              "value": [
                34.33,
                34.49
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
          "id": "drum-av-repair-E3_C06",
          "group": "E3",
          "title": "E3_C06 · 34.830 秒",
          "type": "击打听辨",
          "source": "event_checklist_50.json · E3_C06",
          "focus": "军鼓+右镲重拍",
          "media": [
            {
              "id": "drum-av-repair-E3_C06",
              "kind": "audio",
              "label": "±80 ms 标注区间",
              "src": "media/drum-av-repair-E3_C06.wav",
              "origin": 34.75,
              "offset": 0,
              "sourceName": "参考原声",
              "focus": [
                34.75,
                34.91
              ],
              "end": 34.91,
              "windowOnly": true
            }
          ],
          "fields": [
            {
              "id": "audible-onset",
              "kind": "listening",
              "label": "区间内是否听到起音",
              "value": [
                34.75,
                34.91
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
          "id": "drum-av-repair-E3_C07",
          "group": "E3",
          "title": "E3_C07 · 35.030 秒",
          "type": "击打听辨",
          "source": "event_checklist_50.json · E3_C07",
          "focus": "中央军鼓单打",
          "media": [
            {
              "id": "drum-av-repair-E3_C07",
              "kind": "audio",
              "label": "±80 ms 标注区间",
              "src": "media/drum-av-repair-E3_C07.wav",
              "origin": 34.95,
              "offset": 0,
              "sourceName": "参考原声",
              "focus": [
                34.95,
                35.11
              ],
              "end": 35.11,
              "windowOnly": true
            }
          ],
          "fields": [
            {
              "id": "audible-onset",
              "kind": "listening",
              "label": "区间内是否听到起音",
              "value": [
                34.95,
                35.11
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
          "id": "drum-av-repair-E3_C08",
          "group": "E3",
          "title": "E3_C08 · 35.460 秒",
          "type": "击打听辨",
          "source": "event_checklist_50.json · E3_C08",
          "focus": "进滚奏前最后一次军鼓强击",
          "media": [
            {
              "id": "drum-av-repair-E3_C08",
              "kind": "audio",
              "label": "±80 ms 标注区间",
              "src": "media/drum-av-repair-E3_C08.wav",
              "origin": 35.38,
              "offset": 0,
              "sourceName": "参考原声",
              "focus": [
                35.38,
                35.54
              ],
              "end": 35.54,
              "windowOnly": true
            }
          ],
          "fields": [
            {
              "id": "audible-onset",
              "kind": "listening",
              "label": "区间内是否听到起音",
              "value": [
                35.38,
                35.54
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
          "id": "drum-av-repair-E4_C01",
          "group": "E4",
          "title": "E4_C01 · 69.090 秒",
          "type": "击打听辨",
          "source": "event_checklist_50.json · E4_C01",
          "focus": "高速过门军鼓起手",
          "media": [
            {
              "id": "drum-av-repair-E4_C01",
              "kind": "audio",
              "label": "±80 ms 标注区间",
              "src": "media/drum-av-repair-E4_C01.wav",
              "origin": 69.01,
              "offset": 0,
              "sourceName": "参考原声",
              "focus": [
                69.01,
                69.17
              ],
              "end": 69.17,
              "windowOnly": true
            }
          ],
          "fields": [
            {
              "id": "audible-onset",
              "kind": "listening",
              "label": "区间内是否听到起音",
              "value": [
                69.01,
                69.17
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
          "id": "drum-av-repair-E4_C02",
          "group": "E4",
          "title": "E4_C02 · 69.600 秒",
          "type": "击打听辨",
          "source": "event_checklist_50.json · E4_C02",
          "focus": "快连击中军鼓+底鼓重音",
          "media": [
            {
              "id": "drum-av-repair-E4_C02",
              "kind": "audio",
              "label": "±80 ms 标注区间",
              "src": "media/drum-av-repair-E4_C02.wav",
              "origin": 69.52,
              "offset": 0,
              "sourceName": "参考原声",
              "focus": [
                69.52,
                69.68
              ],
              "end": 69.68,
              "windowOnly": true
            }
          ],
          "fields": [
            {
              "id": "audible-onset",
              "kind": "listening",
              "label": "区间内是否听到起音",
              "value": [
                69.52,
                69.68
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
          "id": "drum-av-repair-E4_C04",
          "group": "E4",
          "title": "E4_C04 · 70.490 秒",
          "type": "击打听辨",
          "source": "event_checklist_50.json · E4_C04",
          "focus": "第1次左臂扫击左上大镲",
          "media": [
            {
              "id": "drum-av-repair-E4_C04",
              "kind": "audio",
              "label": "±80 ms 标注区间",
              "src": "media/drum-av-repair-E4_C04.wav",
              "origin": 70.41,
              "offset": 0,
              "sourceName": "参考原声",
              "focus": [
                70.41,
                70.57
              ],
              "end": 70.57,
              "windowOnly": true
            }
          ],
          "fields": [
            {
              "id": "audible-onset",
              "kind": "listening",
              "label": "区间内是否听到起音",
              "value": [
                70.41,
                70.57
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
          "id": "drum-av-repair-E4_C07",
          "group": "E4",
          "title": "E4_C07 · 71.460 秒",
          "type": "击打听辨",
          "source": "event_checklist_50.json · E4_C07",
          "focus": "右臂直伸击上方通鼓",
          "media": [
            {
              "id": "drum-av-repair-E4_C07",
              "kind": "audio",
              "label": "±80 ms 标注区间",
              "src": "media/drum-av-repair-E4_C07.wav",
              "origin": 71.38,
              "offset": 0,
              "sourceName": "参考原声",
              "focus": [
                71.38,
                71.54
              ],
              "end": 71.54,
              "windowOnly": true
            }
          ],
          "fields": [
            {
              "id": "audible-onset",
              "kind": "listening",
              "label": "区间内是否听到起音",
              "value": [
                71.38,
                71.54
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
          "id": "drum-av-repair-E4_C08",
          "group": "E4",
          "title": "E4_C08 · 71.970 秒",
          "type": "击打听辨",
          "source": "event_checklist_50.json · E4_C08",
          "focus": "右臂扫击右上大镲1",
          "media": [
            {
              "id": "drum-av-repair-E4_C08",
              "kind": "audio",
              "label": "±80 ms 标注区间",
              "src": "media/drum-av-repair-E4_C08.wav",
              "origin": 71.89,
              "offset": 0,
              "sourceName": "参考原声",
              "focus": [
                71.89,
                72.05
              ],
              "end": 72.05,
              "windowOnly": true
            }
          ],
          "fields": [
            {
              "id": "audible-onset",
              "kind": "listening",
              "label": "区间内是否听到起音",
              "value": [
                71.89,
                72.05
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
          "id": "drum-av-repair-E5_C03",
          "group": "E5",
          "title": "E5_C03 · 79.550 秒",
          "type": "击打听辨",
          "source": "event_checklist_50.json · E5_C03",
          "focus": "右臂猛甩最右大镲重击",
          "media": [
            {
              "id": "drum-av-repair-E5_C03",
              "kind": "audio",
              "label": "±80 ms 标注区间",
              "src": "media/drum-av-repair-E5_C03.wav",
              "origin": 79.47,
              "offset": 0,
              "sourceName": "参考原声",
              "focus": [
                79.47,
                79.63
              ],
              "end": 79.63,
              "windowOnly": true
            }
          ],
          "fields": [
            {
              "id": "audible-onset",
              "kind": "listening",
              "label": "区间内是否听到起音",
              "value": [
                79.47,
                79.63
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
          "id": "drum-av-repair-E5_C04",
          "group": "E5",
          "title": "E5_C04 · 79.790 秒",
          "type": "击打听辨",
          "source": "event_checklist_50.json · E5_C04",
          "focus": "右臂直甩右上大镲",
          "media": [
            {
              "id": "drum-av-repair-E5_C04",
              "kind": "audio",
              "label": "±80 ms 标注区间",
              "src": "media/drum-av-repair-E5_C04.wav",
              "origin": 79.71,
              "offset": 0,
              "sourceName": "参考原声",
              "focus": [
                79.71,
                79.87
              ],
              "end": 79.87,
              "windowOnly": true
            }
          ],
          "fields": [
            {
              "id": "audible-onset",
              "kind": "listening",
              "label": "区间内是否听到起音",
              "value": [
                79.71,
                79.87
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
          "id": "drum-av-repair-E5_C05",
          "group": "E5",
          "title": "E5_C05 · 80.080 秒",
          "type": "击打听辨",
          "source": "event_checklist_50.json · E5_C05",
          "focus": "右臂扫击最右大镲/叮叮",
          "media": [
            {
              "id": "drum-av-repair-E5_C05",
              "kind": "audio",
              "label": "±80 ms 标注区间",
              "src": "media/drum-av-repair-E5_C05.wav",
              "origin": 80,
              "offset": 0,
              "sourceName": "参考原声",
              "focus": [
                80,
                80.16
              ],
              "end": 80.16,
              "windowOnly": true
            }
          ],
          "fields": [
            {
              "id": "audible-onset",
              "kind": "listening",
              "label": "区间内是否听到起音",
              "value": [
                80,
                80.16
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
          "id": "drum-av-repair-E5_C07",
          "group": "E5",
          "title": "E5_C07 · 80.680 秒",
          "type": "击打听辨",
          "source": "event_checklist_50.json · E5_C07",
          "focus": "双臂大幅张开击左右大镲",
          "media": [
            {
              "id": "drum-av-repair-E5_C07",
              "kind": "audio",
              "label": "±80 ms 标注区间",
              "src": "media/drum-av-repair-E5_C07.wav",
              "origin": 80.6,
              "offset": 0,
              "sourceName": "参考原声",
              "focus": [
                80.6,
                80.76
              ],
              "end": 80.76,
              "windowOnly": true
            }
          ],
          "fields": [
            {
              "id": "audible-onset",
              "kind": "listening",
              "label": "区间内是否听到起音",
              "value": [
                80.6,
                80.76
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
        },
        {
          "id": "drum-av-repair-E5_C10",
          "group": "E5",
          "title": "E5_C10 · 82.000 秒",
          "type": "击打听辨",
          "source": "event_checklist_50.json · E5_C10",
          "focus": "左臂扫击最左大镲收尾",
          "media": [
            {
              "id": "drum-av-repair-E5_C10",
              "kind": "audio",
              "label": "±80 ms 标注区间",
              "src": "media/drum-av-repair-E5_C10.wav",
              "origin": 81.92,
              "offset": 0,
              "sourceName": "参考原声",
              "focus": [
                81.92,
                82.08
              ],
              "end": 82.08,
              "windowOnly": true
            }
          ],
          "fields": [
            {
              "id": "audible-onset",
              "kind": "listening",
              "label": "区间内是否听到起音",
              "value": [
                81.92,
                82.08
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
      "id": "coach-review-xuanran",
      "memo": "",
      "fields": [
        {
          "id": "speech-start",
          "original": 665.6,
          "status": "pass",
          "correction": null,
          "note": ""
        },
        {
          "id": "speech-end",
          "original": 669.7,
          "status": "pass",
          "correction": null,
          "note": ""
        },
        {
          "id": "player",
          "original": "轩染",
          "status": "pass",
          "correction": null,
          "note": ""
        },
        {
          "id": "statement",
          "original": "轩染的夏洛特绕回、闪现躲达摩大招；不能把“他”指给其他选手。",
          "status": "pass",
          "correction": null,
          "note": ""
        },
        {
          "id": "action",
          "original": [
            642.933,
            645.544
          ],
          "status": "revise",
          "correction": [
            642.933,
            645.544
          ],
          "note": ""
        }
      ]
    },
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
      "id": "coach-review-changsheng",
      "memo": "",
      "fields": [
        {
          "id": "speech-start",
          "original": 705.5,
          "status": "pass",
          "correction": null,
          "note": ""
        },
        {
          "id": "speech-end",
          "original": 708.9,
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
          "original": "长生的不知火舞收割残局；话语在后续复盘，不能把操作发生时间写成话语时间。",
          "status": "pass",
          "correction": null,
          "note": ""
        },
        {
          "id": "action",
          "original": [
            646,
            656
          ],
          "status": "pass",
          "correction": null,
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
      "id": "mid-duel-xiangyu-peel",
      "memo": "",
      "fields": [
        {
          "id": "speech-start",
          "original": 158.8,
          "status": "pass",
          "correction": null,
          "note": ""
        },
        {
          "id": "speech-end",
          "original": 160.5,
          "status": "pass",
          "correction": null,
          "note": ""
        },
        {
          "id": "player",
          "original": "向鱼",
          "status": "pass",
          "correction": null,
          "note": ""
        },
        {
          "id": "statement",
          "original": "向鱼的火舞拆火，令王昭君未能及时接上控制。只取明确的火舞分句，不把前一句王昭君评价排除在其他正确额外高亮之外。",
          "status": "pass",
          "correction": null,
          "note": ""
        },
        {
          "id": "action",
          "original": [
            151,
            158
          ],
          "status": "pass",
          "correction": null,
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
      "id": "mid-duel-xiangyu-entry",
      "memo": "",
      "fields": [
        {
          "id": "speech-start",
          "original": 701.3,
          "status": "pass",
          "correction": null,
          "note": ""
        },
        {
          "id": "speech-end",
          "original": 705.392,
          "status": "revise",
          "correction": 705.392,
          "note": ""
        },
        {
          "id": "player",
          "original": "向鱼",
          "status": "pass",
          "correction": null,
          "note": ""
        },
        {
          "id": "statement",
          "original": "向鱼的不知火舞先卡在深位，随后进场。",
          "status": "pass",
          "correction": null,
          "note": ""
        },
        {
          "id": "action",
          "original": [
            699,
            708.738
          ],
          "status": "revise",
          "correction": [
            699,
            708.738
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
      "id": "assembly-manual-Q01-T03",
      "memo": "",
      "fields": [
        {
          "id": "Q01-T03-range",
          "original": [
            571.747,
            574.5
          ],
          "status": "pass",
          "correction": null,
          "note": ""
        },
        {
          "id": "Q01-T03-meaning",
          "original": "原Conversation279对557的即时选件提醒。",
          "status": "pass",
          "correction": null,
          "note": ""
        },
        {
          "id": "Q01-F2",
          "original": "约571秒附近另一次拿盘有其独立的确认底层托盘提醒。",
          "status": "pass",
          "correction": null,
          "note": ""
        }
      ]
    },
    {
      "id": "assembly-manual-Q01-T04",
      "memo": "",
      "fields": [
        {
          "id": "Q01-T04-range",
          "original": [
            577.347,
            581.5
          ],
          "status": "pass",
          "correction": null,
          "note": ""
        },
        {
          "id": "Q01-T04-meaning",
          "original": "原Conversation281追溯221并要求拧下当前托盘。",
          "status": "pass",
          "correction": null,
          "note": ""
        },
        {
          "id": "Q01-F1",
          "original": "已装托盘的返工关联到约450秒的早先选件过程。",
          "status": "pass",
          "correction": null,
          "note": ""
        },
        {
          "id": "Q01-F3",
          "original": "返工要求撤下的是此前已经装上的当前托盘。",
          "status": "pass",
          "correction": null,
          "note": ""
        }
      ]
    },
    {
      "id": "assembly-manual-Q02-T04",
      "memo": "",
      "fields": [
        {
          "id": "Q02-T04-range",
          "original": [
            62.031,
            68.09
          ],
          "status": "pass",
          "correction": null,
          "note": ""
        },
        {
          "id": "Q02-T04-27",
          "original": [
            62.031,
            63.147
          ],
          "status": "revise",
          "correction": [
            62.031,
            63.047
          ],
          "note": ""
        },
        {
          "id": "Q02-T04-28",
          "original": [
            63.171,
            65.73
          ],
          "status": "revise",
          "correction": [
            63.171,
            65.78
          ],
          "note": ""
        },
        {
          "id": "Q02-T04-29",
          "original": [
            65.778,
            68.09
          ],
          "status": "revise",
          "correction": [
            65.572,
            68.09
          ],
          "note": ""
        },
        {
          "id": "Q02-T04-meaning",
          "original": "后一次指导之后，操作者拆开部件、翻转并重新对齐，作为同一次连续调整响应。",
          "status": "pass",
          "correction": null,
          "note": ""
        },
        {
          "id": "Q02-F1",
          "original": "首次翻转后仍发生了后续拆开、再翻转的调整。",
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
      "id": "assembly-manual-Q09-T03",
      "memo": "",
      "fields": [
        {
          "id": "Q09-T03-range",
          "original": [
            1044.982,
            1046.918
          ],
          "status": "pass",
          "correction": null,
          "note": ""
        },
        {
          "id": "Q09-T03-meaning",
          "original": "追加要求明确为拿两把扳手。",
          "status": "pass",
          "correction": null,
          "note": ""
        },
        {
          "id": "Q09-T04-range",
          "original": [
            1047.022,
            1052.049
          ],
          "status": "pass",
          "correction": null,
          "note": ""
        },
        {
          "id": "Q09-T04-meaning",
          "original": "第二次要求两把扳手之后，操作者补取另一把扳手并放入连接处，作为连续工具响应。",
          "status": "pass",
          "correction": null,
          "note": ""
        },
        {
          "id": "Q09-F2",
          "original": "第二次追加要求是拿两把扳手。",
          "status": "pass",
          "correction": null,
          "note": ""
        },
        {
          "id": "Q09-F3",
          "original": "追加提醒之后操作者拿取了另一把扳手。",
          "status": "pass",
          "correction": null,
          "note": ""
        },
        {
          "id": "Q09-F4",
          "original": "拿取后的另一把扳手被放入相关连接处。",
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
      "id": "assembly-manual-Q07-source-gap",
      "memo": "听声音是能分清楚对齐和插入两个部分的，可以看作一轮",
      "fields": [
        {
          "id": "Q07-T03-review",
          "original": [
            951.792,
            954.625
          ],
          "status": "pass",
          "correction": null,
          "note": ""
        }
      ]
    },
    {
      "id": "assembly-manual-Q08-source-gap",
      "memo": "",
      "fields": [
        {
          "id": "Q08-F3-review",
          "original": "两次掉落之间能确认重新安装的尝试，装妥状态仍需画面支持。",
          "status": "revise",
          "correction": "两次掉落之间能确认重新安装的尝试，但还是没有装妥。",
          "note": "642.648时以固定到位但是到位后没摞紧所以发生第二次掉落"
        },
        {
          "id": "Q08-speech-review",
          "original": "这段动作链暂未确认对应的口头干预。",
          "status": "revise",
          "correction": "这段动作链没有口头干预。",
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
      "id": "drum-av-repair-E1_C04",
      "memo": "",
      "fields": [
        {
          "id": "audible-onset",
          "original": [
            4.07,
            4.23
          ],
          "status": "pass",
          "correction": null,
          "note": ""
        }
      ]
    },
    {
      "id": "drum-av-repair-E1_C05",
      "memo": "",
      "fields": [
        {
          "id": "audible-onset",
          "original": [
            4.29,
            4.45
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
      "id": "drum-av-repair-E1_C07",
      "memo": "",
      "fields": [
        {
          "id": "audible-onset",
          "original": [
            4.91,
            5.07
          ],
          "status": "pass",
          "correction": null,
          "note": ""
        }
      ]
    },
    {
      "id": "drum-av-repair-E1_C08",
      "memo": "",
      "fields": [
        {
          "id": "audible-onset",
          "original": [
            5.11,
            5.27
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
      "id": "drum-av-repair-E1_C10",
      "memo": "",
      "fields": [
        {
          "id": "audible-onset",
          "original": [
            5.94,
            6.1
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
      "id": "drum-av-repair-E2_C02",
      "memo": "",
      "fields": [
        {
          "id": "audible-onset",
          "original": [
            27.34,
            27.5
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
      "id": "drum-av-repair-E2_C04",
      "memo": "",
      "fields": [
        {
          "id": "audible-onset",
          "original": [
            28.06,
            28.22
          ],
          "status": "pass",
          "correction": null,
          "note": ""
        }
      ]
    },
    {
      "id": "drum-av-repair-E2_C05",
      "memo": "",
      "fields": [
        {
          "id": "audible-onset",
          "original": [
            28.26,
            28.42
          ],
          "status": "pass",
          "correction": null,
          "note": ""
        }
      ]
    },
    {
      "id": "drum-av-repair-E2_C06",
      "memo": "",
      "fields": [
        {
          "id": "audible-onset",
          "original": [
            28.63,
            28.79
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
      "id": "drum-av-repair-E2_C09",
      "memo": "",
      "fields": [
        {
          "id": "audible-onset",
          "original": [
            29.47,
            29.63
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
      "id": "drum-av-repair-E3_C10",
      "memo": "",
      "fields": [
        {
          "id": "audible-onset",
          "original": [
            33.73,
            33.89
          ],
          "status": "unsure",
          "correction": null,
          "note": "声音比较轻"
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
      "id": "drum-av-repair-E3_C04",
      "memo": "",
      "fields": [
        {
          "id": "audible-onset",
          "original": [
            34.33,
            34.49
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
      "id": "drum-av-repair-E3_C06",
      "memo": "",
      "fields": [
        {
          "id": "audible-onset",
          "original": [
            34.75,
            34.91
          ],
          "status": "pass",
          "correction": null,
          "note": ""
        }
      ]
    },
    {
      "id": "drum-av-repair-E3_C07",
      "memo": "",
      "fields": [
        {
          "id": "audible-onset",
          "original": [
            34.95,
            35.11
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
      "id": "drum-av-repair-E3_C08",
      "memo": "",
      "fields": [
        {
          "id": "audible-onset",
          "original": [
            35.38,
            35.54
          ],
          "status": "pass",
          "correction": null,
          "note": ""
        }
      ]
    },
    {
      "id": "drum-av-repair-E4_C01",
      "memo": "",
      "fields": [
        {
          "id": "audible-onset",
          "original": [
            69.01,
            69.17
          ],
          "status": "pass",
          "correction": null,
          "note": ""
        }
      ]
    },
    {
      "id": "drum-av-repair-E4_C02",
      "memo": "",
      "fields": [
        {
          "id": "audible-onset",
          "original": [
            69.52,
            69.68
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
      "id": "drum-av-repair-E4_C04",
      "memo": "",
      "fields": [
        {
          "id": "audible-onset",
          "original": [
            70.41,
            70.57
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
      "id": "drum-av-repair-E4_C07",
      "memo": "",
      "fields": [
        {
          "id": "audible-onset",
          "original": [
            71.38,
            71.54
          ],
          "status": "pass",
          "correction": null,
          "note": ""
        }
      ]
    },
    {
      "id": "drum-av-repair-E4_C08",
      "memo": "",
      "fields": [
        {
          "id": "audible-onset",
          "original": [
            71.89,
            72.05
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
      "id": "drum-av-repair-E5_C03",
      "memo": "",
      "fields": [
        {
          "id": "audible-onset",
          "original": [
            79.47,
            79.63
          ],
          "status": "pass",
          "correction": null,
          "note": ""
        }
      ]
    },
    {
      "id": "drum-av-repair-E5_C04",
      "memo": "",
      "fields": [
        {
          "id": "audible-onset",
          "original": [
            79.71,
            79.87
          ],
          "status": "pass",
          "correction": null,
          "note": ""
        }
      ]
    },
    {
      "id": "drum-av-repair-E5_C05",
      "memo": "",
      "fields": [
        {
          "id": "audible-onset",
          "original": [
            80,
            80.16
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
      "id": "drum-av-repair-E5_C07",
      "memo": "",
      "fields": [
        {
          "id": "audible-onset",
          "original": [
            80.6,
            80.76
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
    },
    {
      "id": "drum-av-repair-E5_C10",
      "memo": "",
      "fields": [
        {
          "id": "audible-onset",
          "original": [
            81.92,
            82.08
          ],
          "status": "pass",
          "correction": null,
          "note": ""
        }
      ]
    }
  ],
  "reviewContext": {
    "coach-review-xuanran": {
      "action": {
        "before": [
          640,
          655
        ]
      }
    },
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
    "mid-duel-xiangyu-entry": {
      "speech-end": {
        "before": 702.3
      },
      "action": {
        "before": [
          699,
          710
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
