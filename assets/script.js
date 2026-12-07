(function () {
  "use strict";

  var ageDisplay = document.getElementById("age");

  if (ageDisplay) {
    function updateAge() {
      var today = new Date();
      var age = today.getFullYear() - 2008;

      if (today.getMonth() < 10 || (today.getMonth() === 10 && today.getDate() < 13)) {
        age -= 1;
      }

      ageDisplay.textContent = age;
    }

    updateAge();
    setInterval(updateAge, 60000);
  }

  function makePixelSprite(width, height, scale, painter, destination) {
    var canvas = document.createElement("canvas");

    canvas.className = "px";
    canvas.width = width;
    canvas.height = height;
    canvas.style.width = width * scale + "px";
    canvas.style.height = height * scale + "px";
    painter(canvas.getContext("2d"));
    destination.appendChild(canvas);
  }

  function makePlanet(color, ringColor, shade) {
    return function (context) {
      for (var row = 0; row < 14; row += 1) {
        for (var column = 0; column < 14; column += 1) {
          if (Math.hypot(row - 6.5, column - 6.5) <= 6) {
            context.fillStyle = row + column > 14 ? shade : color;
            context.fillRect(row, column, 1, 1);
          }
        }
      }

      if (ringColor) {
        context.fillStyle = ringColor;
        for (var pixel = 0; pixel < 14; pixel += 1) {
          context.fillRect(pixel, Math.round(7 + (pixel - 6.5) * 0.35), 1, 1);
        }
      }
    };
  }

  function paintFish(context) {
    var pattern = [
      "..........1.1.",
      "..11111..111.",
      ".1111111.11..",
      "11.11111111..",
      ".1111111.11..",
      "..11111..111.",
      "..........1.1.",
    ];

    context.fillStyle = "#ffe11a";
    pattern.forEach(function (line, row) {
      for (var column = 0; column < line.length; column += 1) {
        if (line[column] === "1") {
          context.fillRect(column, row + 3, 1, 1);
        }
      }
    });
    context.fillStyle = "#000";
    context.fillRect(4, 5, 1, 1);
  }

  function paintStar(context) {
    context.fillStyle = "#fff";
    context.fillRect(3, 0, 1, 7);
    context.fillRect(0, 3, 7, 1);
  }

  function paintTowel(context) {
    for (var row = 0; row < 10; row += 1) {
      context.fillStyle = row === 2 || row === 7 ? "#ff2b2b" : "#2f9bff";
      context.fillRect(0, row, 14, 1);
    }
  }

  function makeArtwork(pattern, palette) {
    return function (context) {
      pattern.forEach(function (line, row) {
        for (var column = 0; column < line.length; column += 1) {
          if (palette[line[column]]) {
            context.fillStyle = palette[line[column]];
            context.fillRect(column, row, 1, 1);
          }
        }
      });
    };
  }

  var rocket = makeArtwork(
    [
      "....11....",
      "...1111...",
      "...1221...",
      "...1221...",
      "...1111...",
      "..311113..",
      "..311113..",
      "..311113..",
      "..33..33..",
      "....44....",
      "...4554...",
      "....44....",
    ],
    {
      1: "#e8f0ff",
      2: "#2f9bff",
      3: "#ff2b2b",
      4: "#ffe11a",
      5: "#ff9a2a",
    },
  );

  var ufo = makeArtwork(
    [
      "....333333....",
      "...33333333...",
      "11111111111111",
      ".122122122122.",
      "..1111111111..",
      "...1......1...",
    ],
    {
      1: "#9aa7b8",
      2: "#ffe11a",
      3: "#33ff66",
    },
  );

  function paintComet(context) {
    context.fillStyle = "#fff";
    context.fillRect(10, 2, 3, 3);
    context.fillStyle = "#9cf";
    for (var pixel = 0; pixel < 9; pixel += 1) {
      context.fillRect(9 - pixel, 4 + pixel, 1, 1);
      context.fillRect(8 - pixel, 4 + pixel, 1, 1);
    }
  }

  var sprites = [
    [makePlanet("#d8d8d8", 0, "#8a8a8a"), 14, 14],
    [rocket, 10, 12],
    [makePlanet("#ff5a2a", 0, "#b02a10"), 14, 14],
    [paintStar, 7, 7],
    [paintFish, 14, 14],
    [makePlanet("#e8c36a", "#ffe11a", "#a8802a"), 14, 14],
    [ufo, 14, 6],
    [paintStar, 7, 7],
    [makePlanet("#3aa0ff", 0, "#1a5fb0"), 14, 14],
    [paintComet, 14, 14],
    [paintTowel, 14, 10],
    [makePlanet("#33ff66", 0, "#12a038"), 14, 14],
  ];
  var spriteTray = document.getElementById("sprites");

  if (spriteTray) {
    sprites.forEach(function (sprite) {
      makePixelSprite(sprite[1], sprite[2], 3, sprite[0], spriteTray);
    });
  }

  var fishFacts = [
    [
      "Brain",
      "Takes in the signals from the speech centres of whoever is talking to you.",
    ],
    [
      "Gas bladder",
      "Keeps the fish afloat while the rest of it does something impossible.",
    ],
    [
      "Energy filter",
      "Soaks up brain wave energy. It is the fish's only food source.",
    ],
    [
      "Liver",
      "Handles the leftovers. Nobody has ever asked what it does about them.",
    ],
    [
      "Digestion",
      "Turns the mind's background noise into something the fish can use.",
    ],
    ["Eye", "Optional. The fish gets along fine without looking at anything."],
  ];
  var fishOrder = [0, 2, 4, 1, 3, 5];
  var parts = Array.prototype.slice.call(document.querySelectorAll(".p"));
  var caption = document.getElementById("cap");
  var captionTimer;
  var factIndex = 0;
  var automaticCaption = true;
  var reducedMotion = matchMedia("(prefers-reduced-motion:reduce)").matches;

  function showFishFact(index) {
    if (!caption) {
      return;
    }

    clearTimeout(captionTimer);
    parts.forEach(function (part, partIndex) {
      part.classList.toggle("on", partIndex === index);
    });

    var text = fishFacts[index][0] + ": " + fishFacts[index][1];
    var characterIndex = 0;

    if (reducedMotion) {
      caption.textContent = text;
      return;
    }

    function typeCaption() {
      caption.textContent = text.slice(0, characterIndex++);
      if (characterIndex <= text.length) {
        captionTimer = setTimeout(typeCaption, 22);
      }
    }

    typeCaption();
  }

  parts.forEach(function (part, index) {
    function selectPart() {
      automaticCaption = false;
      showFishFact(index);
    }

    part.addEventListener("click", selectPart);
    part.addEventListener("focus", selectPart);
    part.addEventListener("keydown", function (event) {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        selectPart();
      }
    });
  });

  function cycleFishFacts() {
    if (automaticCaption && !document.hidden) {
      showFishFact(fishOrder[factIndex++ % fishOrder.length]);
    }
    if (automaticCaption) {
      setTimeout(cycleFishFacts, 6500);
    }
  }
  cycleFishFacts();

  var database = null;
  var canvas = document.getElementById("cv");
  var canvasContext = canvas && canvas.getContext("2d");
  var strokes = [];
  var selectedColor = "#ffffff";
  var selectedSize = 4;
  var currentStroke = null;
  var tools = document.getElementById("tools");
  var drawingNote = document.getElementById("dnote");

  if (canvas) {
    [
      "#ffffff",
      "#ffe11a",
      "#ff2b2b",
      "#33ff66",
      "#2f9bff",
      "#ff5fa8",
      "#000000",
    ].forEach(function (color, index) {
      var button = document.createElement("button");
      button.className = "sw" + (index ? "" : " on");
      button.style.background = color;
      button.title = color === "#000000" ? "eraser" : color;
      button.setAttribute("aria-label", button.title);
      button.onclick = function () {
        selectedColor = color;
        Array.prototype.forEach.call(
          tools.querySelectorAll(".sw"),
          function (swatch) {
            swatch.classList.remove("on");
          },
        );
        button.classList.add("on");
      };
      tools.appendChild(button);
    });

    [2, 5, 10].forEach(function (size, index) {
      var button = document.createElement("button");
      button.className = "sz" + (index === 1 ? " on" : "");
      button.textContent = size + "px";
      button.onclick = function () {
        selectedSize = size;
        Array.prototype.forEach.call(
          tools.querySelectorAll(".sz"),
          function (option) {
            option.classList.remove("on");
          },
        );
        button.classList.add("on");
      };
      tools.appendChild(button);
    });

    function paintStroke(stroke) {
      canvasContext.strokeStyle = stroke.c;
      canvasContext.fillStyle = stroke.c;
      canvasContext.lineWidth = stroke.w;
      canvasContext.lineCap = canvasContext.lineJoin = "round";
      var points = stroke.pts;
      canvasContext.beginPath();

      if (points.length < 4) {
        canvasContext.arc(points[0], points[1], stroke.w / 2, 0, 7);
        canvasContext.fill();
        return;
      }

      canvasContext.moveTo(points[0], points[1]);
      for (var point = 2; point < points.length; point += 2) {
        canvasContext.lineTo(points[point], points[point + 1]);
      }
      canvasContext.stroke();
    }

    function repaintWall() {
      canvasContext.clearRect(0, 0, 600, 360);
      strokes.forEach(paintStroke);
    }

    function canvasPosition(event) {
      var bounds = canvas.getBoundingClientRect();
      return [
        Math.round(((event.clientX - bounds.left) * 600) / bounds.width),
        Math.round(((event.clientY - bounds.top) * 360) / bounds.height),
      ];
    }

    canvas.addEventListener("pointerdown", function (event) {
      canvas.setPointerCapture(event.pointerId);
      var point = canvasPosition(event);
      currentStroke = { pts: point, c: selectedColor, w: selectedSize };
      paintStroke(currentStroke);
    });

    canvas.addEventListener("pointermove", function (event) {
      if (!currentStroke || currentStroke.pts.length > 3000) {
        return;
      }

      var point = canvasPosition(event);
      var last = currentStroke.pts.length;
      if (
        Math.abs(point[0] - currentStroke.pts[last - 2]) +
          Math.abs(point[1] - currentStroke.pts[last - 1]) <
        2
      ) {
        return;
      }

      currentStroke.pts.push(point[0], point[1]);
      paintStroke({
        pts: currentStroke.pts.slice(-4),
        c: currentStroke.c,
        w: currentStroke.w,
      });
    });

    function finishStroke() {
      if (!currentStroke) {
        return;
      }

      var finished = currentStroke;
      currentStroke = null;
      strokes.push(finished);

      if (database) {
        database
          .collection("draw")
          .add({
            pts: finished.pts,
            c: finished.c,
            w: finished.w,
            t: Date.now(),
          })
          .catch(function () {
            drawingNote.textContent =
              "Could not save that stroke. You may need to be signed in with edit access.";
          });
      } else {
        drawingNote.textContent =
          "Saving is offline: your drawing stays on this screen only.";
      }
    }

    canvas.addEventListener("pointerup", finishStroke);
    canvas.addEventListener("pointercancel", finishStroke);
  }

  var chatLog = document.getElementById("chatlog");
  var handleInput = document.getElementById("cn");
  var chatInput = document.getElementById("ct");
  var chatNote = document.getElementById("cnote");
  var myIdentity = "anon";

  function scrollChat() {
    if (chatLog) {
      chatLog.scrollTop = chatLog.scrollHeight;
    }
  }

  if (chatLog) {
    try {
      handleInput.value = localStorage.getItem("handle") || "";
    } catch (error) {}

    function sendChatMessage() {
      var message = chatInput.value.trim();
      var handle = handleInput.value.trim() || "anon";
      if (!message || !database) {
        return;
      }

      try {
        localStorage.setItem("handle", handle);
      } catch (error) {}

      chatInput.value = "";
      database
        .collection("chat")
        .add({
          n: handle,
          m: message,
          t: Date.now(),
          u: myIdentity,
        })
        .catch(function () {
          chatNote.textContent = "Message not saved. You may need edit access.";
        });
    }

    document.getElementById("cs").onclick = sendChatMessage;
    chatInput.addEventListener("keydown", function (event) {
      if (event.key === "Enter") {
        sendChatMessage();
      }
    });
    scrollChat();
  }

  function padVisits(value) {
    return ("0000000" + value).slice(-7);
  }

  function offlineNote() {
    if (chatNote) {
      chatNote.textContent =
        "Chat needs a signed-in viewer with access. Messages cannot be sent or saved right now.";
    }
    if (drawingNote) {
      drawingNote.textContent =
        "Drawing is local only for now. The shared wall needs a signed-in viewer.";
    }
    var visits = document.getElementById("hits");
    if (visits) {
      visits.textContent = "-------";
    }
  }

  if (typeof claude !== "undefined") {
    Promise.race([
      claude.use("db"),
      new Promise(function (resolve) {
        setTimeout(function () {
          resolve(null);
        }, 10000);
      }),
    ]).then(function (connectedDatabase) {
      database = connectedDatabase;
      if (!database) {
        offlineNote();
        return;
      }

      claude.use("user").then(function (user) {
        if (!user) {
          return;
        }

        user
          .id()
          .then(function (identity) {
            myIdentity = identity;
            var visitor = database.doc("visitors/" + identity);
            visitor
              .get()
              .then(function (snapshot) {
                var visits = snapshot.exists ? snapshot.data().visits || 0 : 0;
                visitor
                  .set({ visits: visits + 1, last: Date.now() })
                  .catch(function () {});
              })
              .catch(function () {});
          })
          .catch(function () {});

        user.canEdit().then(function (canEdit) {
          if (canEdit) {
            var clearButton = document.getElementById("clr");
            if (clearButton) {
              clearButton.hidden = false;
            }
          }
        });
      });

      database.collection("visitors").onSnapshot(
        function (snapshot) {
          var totalVisits = 0;
          snapshot.docs.forEach(function (visitor) {
            totalVisits += visitor.data().visits || 0;
          });
          document.getElementById("hits").textContent = padVisits(totalVisits);
          document.getElementById("uniq").textContent = snapshot.docs.length;
        },
        function () {},
      );

      if (canvas) {
        database
          .collection("draw")
          .orderBy("t", "desc")
          .limit(300)
          .onSnapshot(
            function (snapshot) {
              strokes = snapshot.docs
                .map(function (stroke) {
                  return stroke.data();
                })
                .reverse();
              repaintWall();
            },
            function () {
              drawingNote.textContent = "Could not load the wall.";
            },
          );
      }

      if (chatLog) {
        database
          .collection("chat")
          .orderBy("t", "desc")
          .limit(60)
          .onSnapshot(
            function (snapshot) {
              var atEnd =
                chatLog.scrollHeight -
                  chatLog.scrollTop -
                  chatLog.clientHeight <
                40;
              chatLog.textContent = "";
              snapshot.docs
                .map(function (message) {
                  return message.data();
                })
                .reverse()
                .forEach(function (message) {
                  var paragraph = document.createElement("p");
                  paragraph.className = "m";
                  var handle = document.createElement("b");
                  handle.textContent = message.n;
                  var timestamp = document.createElement("small");
                  timestamp.textContent =
                    " " +
                    new Date(message.t).toLocaleString([], {
                      month: "short",
                      day: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    }) +
                    " ";
                  paragraph.appendChild(handle);
                  paragraph.appendChild(timestamp);
                  paragraph.appendChild(document.createTextNode(message.m));
                  chatLog.appendChild(paragraph);
                });
              if (atEnd) {
                scrollChat();
              }
            },
            function () {
              chatNote.textContent = "Could not load the chat.";
            },
          );
      }

      var clearButton = document.getElementById("clr");
      if (clearButton) {
        clearButton.onclick = function () {
          database
            .collection("draw")
            .get()
            .then(function (snapshot) {
              snapshot.docs.forEach(function (stroke) {
                database.doc("draw/" + stroke.id).delete();
              });
            });
        };
      }
    });
  }

  var links = Array.prototype.slice.call(document.querySelectorAll("#nav a"));
  var filename = location.pathname.split("/").pop() || "index.html";
  var pageKey =
    filename === "index.html" ? "home" : filename.replace(".html", "");

  links.forEach(function (link) {
    link.classList.toggle(
      "on",
      link.getAttribute("href") === filename ||
        (pageKey === "home" && link.getAttribute("href") === "index.html"),
    );
  });

  if (pageKey === "chat" && typeof scrollChat === "function") {
    scrollChat();
  }
})();
