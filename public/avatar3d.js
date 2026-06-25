(function () {
  "use strict";

  window.avatar3D = {
    setSpeaking: function (val) {
      var box = document.getElementById("avatarBox");
      if (box) box.classList.toggle("speaking", !!val);
    },
    setExpression: function () {},
    setMode: function () {},
    triggerGesture: function () {}
  };

  function init() {
    var canvas = document.getElementById("avatarCanvas");
    var avatar2d = document.getElementById("avatar2d");
    var avatarBox = document.getElementById("avatarBox");

    if (!canvas || typeof THREE === "undefined") return;
    if (avatar2d) avatar2d.style.display = "flex";

    canvas.style.cssText =
      "position:absolute;top:0;left:0;width:100%;height:100%;" +
      "z-index:5;border-radius:50%;display:none;";

    var loadingBadge = document.createElement("div");
    loadingBadge.id = "avatar3dLoading";
    loadingBadge.style.cssText =
      "position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);" +
      "min-width:126px;height:34px;padding:0 14px;background:rgba(255,241,246,0.94);" +
      "color:#7c4658;z-index:6;display:flex;align-items:center;justify-content:center;" +
      "font:600 12px sans-serif;border-radius:18px;pointer-events:none;" +
      "box-shadow:0 8px 20px rgba(118,70,92,0.18);";
    loadingBadge.textContent = "数字人加载中...";
    if (avatarBox) avatarBox.appendChild(loadingBadge);

    function fallback2d() {
      if (loadingBadge) loadingBadge.style.display = "none";
      canvas.style.display = "none";
      if (avatar2d) avatar2d.style.display = "flex";
    }

    var renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
      renderer.setClearColor(0xfdf7fb, 0);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.08;
      renderer.outputEncoding = THREE.sRGBEncoding;
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    } catch (error) {
      fallback2d();
      return;
    }

    try {
      var scene = new THREE.Scene();
      scene.fog = new THREE.Fog(0xfdf7fb, 2.8, 6.5);

      var camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
      camera.position.set(0, 1.22, 2.75);
      camera.lookAt(0, 1.05, 0);

      scene.add(new THREE.HemisphereLight(0xffffff, 0xf3cad8, 1.05));
      scene.add(new THREE.AmbientLight(0xfff4f8, 0.55));

      var keyLight = new THREE.DirectionalLight(0xffffff, 1.45);
      keyLight.position.set(2.5, 4.2, 2.8);
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.width = 1024;
      keyLight.shadow.mapSize.height = 1024;
      keyLight.shadow.camera.near = 0.5;
      keyLight.shadow.camera.far = 12;
      keyLight.shadow.camera.left = -2;
      keyLight.shadow.camera.right = 2;
      keyLight.shadow.camera.top = 2;
      keyLight.shadow.camera.bottom = -2;
      keyLight.shadow.bias = -0.0008;
      scene.add(keyLight);

      var fillLight = new THREE.DirectionalLight(0xffd6e5, 0.9);
      fillLight.position.set(-3, 1.8, 2);
      scene.add(fillLight);

      var rimLight = new THREE.DirectionalLight(0xf6bdd7, 0.75);
      rimLight.position.set(0, 1.6, -3);
      scene.add(rimLight);

      var ground = new THREE.Mesh(
        new THREE.CircleGeometry(2.15, 48),
        new THREE.ShadowMaterial({ opacity: 0.14 })
      );
      ground.rotation.x = -Math.PI / 2;
      ground.position.y = 0.001;
      ground.receiveShadow = true;
      scene.add(ground);

      var particleGeo = new THREE.BufferGeometry();
      var particleCount = 42;
      var positions = new Float32Array(particleCount * 3);
      for (var i = 0; i < particleCount; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 5;
        positions[i * 3 + 1] = Math.random() * 2.6 + 0.4;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 2.6 - 1.2;
      }
      particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      var particles = new THREE.Points(
        particleGeo,
        new THREE.PointsMaterial({
          color: 0xf7bdd1,
          size: 0.028,
          transparent: true,
          opacity: 0.55,
          sizeAttenuation: true,
          depthWrite: false
        })
      );
      scene.add(particles);

      var bunnyGroup = new THREE.Group();
      scene.add(bunnyGroup);

      var materials = {
        pink: new THREE.MeshStandardMaterial({
          color: 0xf7c8d7,
          roughness: 0.92,
          metalness: 0.02
        }),
        pinkSoft: new THREE.MeshStandardMaterial({
          color: 0xf4bfce,
          roughness: 0.95,
          metalness: 0.01
        }),
        blush: new THREE.MeshStandardMaterial({
          color: 0xee98b4,
          roughness: 0.95,
          metalness: 0
        }),
        cream: new THREE.MeshStandardMaterial({
          color: 0xfffbf7,
          roughness: 0.98,
          metalness: 0
        }),
        brown: new THREE.MeshStandardMaterial({
          color: 0x5b2c26,
          roughness: 0.84,
          metalness: 0.03
        }),
        blue: new THREE.MeshStandardMaterial({
          color: 0x7fdcf2,
          roughness: 0.75,
          metalness: 0.02,
          transparent: true,
          opacity: 0
        }),
        white: new THREE.MeshStandardMaterial({
          color: 0xffffff,
          roughness: 0.9,
          metalness: 0
        })
      };

      function addMesh(parent, geometry, material, x, y, z, rx, ry, rz, sx, sy, sz) {
        var mesh = new THREE.Mesh(geometry, material);
        mesh.position.set(x || 0, y || 0, z || 0);
        mesh.rotation.set(rx || 0, ry || 0, rz || 0);
        mesh.scale.set(sx || 1, sy || 1, sz || 1);
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        parent.add(mesh);
        return mesh;
      }

      function addCapsuleLike(parent, material, radius, bodyHeight, x, y, z, rx, ry, rz, sx, sy, sz) {
        var group = new THREE.Group();
        group.position.set(x || 0, y || 0, z || 0);
        group.rotation.set(rx || 0, ry || 0, rz || 0);
        group.scale.set(sx || 1, sy || 1, sz || 1);
        parent.add(group);

        if (bodyHeight > 0) {
          addMesh(group, new THREE.CylinderGeometry(radius, radius, bodyHeight, 20, 1), material, 0, 0, 0);
        }
        addMesh(group, new THREE.SphereGeometry(radius, 20, 20), material, 0, bodyHeight / 2, 0);
        addMesh(group, new THREE.SphereGeometry(radius, 20, 20), material, 0, -bodyHeight / 2, 0);
        return group;
      }

      var headPivot = new THREE.Group();
      headPivot.position.set(0, 1.08, 0);
      bunnyGroup.add(headPivot);

      addMesh(
        headPivot,
        new THREE.SphereGeometry(0.82, 48, 48),
        materials.pink,
        0,
        0,
        0,
        0.08,
        0,
        0,
        1.08,
        0.98,
        1
      );

      var earLeft = addCapsuleLike(
        headPivot,
        materials.pink,
        0.16,
        0.7,
        -0.31,
        0.85,
        -0.03,
        -0.08,
        0,
        -0.1
      );
      var earRight = addCapsuleLike(
        headPivot,
        materials.pink,
        0.16,
        0.68,
        0.33,
        0.84,
        -0.03,
        0.04,
        0,
        0.16
      );

      addCapsuleLike(
        headPivot,
        materials.pinkSoft,
        0.1,
        0.56,
        -0.31,
        0.85,
        0.04,
        -0.08,
        0,
        -0.1,
        0.9,
        0.88,
        0.92
      );
      addCapsuleLike(
        headPivot,
        materials.pinkSoft,
        0.1,
        0.54,
        0.33,
        0.84,
        0.04,
        0.04,
        0,
        0.16,
        0.9,
        0.88,
        0.92
      );

      var faceGroup = new THREE.Group();
      faceGroup.position.set(0, -0.04, 0.72);
      headPivot.add(faceGroup);

      var cheekLeft = addMesh(
        faceGroup,
        new THREE.SphereGeometry(0.135, 24, 24),
        materials.blush,
        -0.34,
        -0.05,
        -0.01,
        0,
        0,
        0,
        1.2,
        1,
        0.65
      );
      var cheekRight = addMesh(
        faceGroup,
        new THREE.SphereGeometry(0.135, 24, 24),
        materials.blush,
        0.34,
        -0.05,
        -0.01,
        0,
        0,
        0,
        1.2,
        1,
        0.65
      );

      addMesh(
        faceGroup,
        new THREE.SphereGeometry(0.3, 36, 36),
        materials.cream,
        0,
        -0.02,
        0,
        0,
        0,
        0,
        1.2,
        0.98,
        0.72
      );

      var eyeLeftPivot = new THREE.Group();
      eyeLeftPivot.position.set(-0.22, 0.05, 0.11);
      faceGroup.add(eyeLeftPivot);

      var eyeRightPivot = new THREE.Group();
      eyeRightPivot.position.set(0.22, 0.05, 0.11);
      faceGroup.add(eyeRightPivot);

      var eyeMaterialLeft = materials.brown.clone();
      eyeMaterialLeft.transparent = true;
      var eyeMaterialRight = materials.brown.clone();
      eyeMaterialRight.transparent = true;
      var mouthMaterial = materials.brown.clone();

      var eyeLeft = addCapsuleLike(
        eyeLeftPivot,
        eyeMaterialLeft,
        0.028,
        0.1,
        0,
        0,
        0,
        0,
        0,
        1.15,
        1,
        0.65,
        0.9
      );
      var eyeRight = addCapsuleLike(
        eyeRightPivot,
        eyeMaterialRight,
        0.028,
        0.1,
        0,
        0,
        0,
        0,
        0,
        -1.15,
        1,
        0.65,
        0.9
      );

      var mouthGroup = new THREE.Group();
      mouthGroup.position.set(0, -0.03, 0.13);
      faceGroup.add(mouthGroup);

      var mouthLeft = addMesh(
        mouthGroup,
        new THREE.TorusGeometry(0.055, 0.018, 12, 24, Math.PI),
        mouthMaterial,
        -0.05,
        0.005,
        0,
        0,
        0,
        -0.15
      );
      var mouthRight = addMesh(
        mouthGroup,
        new THREE.TorusGeometry(0.055, 0.018, 12, 24, Math.PI),
        mouthMaterial,
        0.05,
        0.005,
        0,
        0,
        Math.PI,
        0.15
      );
      var tongue = addMesh(
        mouthGroup,
        new THREE.SphereGeometry(0.05, 20, 20),
        materials.blush,
        0,
        -0.1,
        0.01,
        0,
        0,
        0,
        0.8,
        1.1,
        0.8
      );

      var starLeft = addMesh(
        faceGroup,
        new THREE.CylinderGeometry(0.075, 0.075, 0.018, 5),
        new THREE.MeshStandardMaterial({
          color: 0xf6c859,
          emissive: 0x704a09,
          emissiveIntensity: 0.55,
          roughness: 0.62,
          metalness: 0.18,
          transparent: true,
          opacity: 0
        }),
        -0.22,
        0.05,
        0.12,
        Math.PI / 2,
        0,
        0.4
      );
      var starRight = addMesh(
        faceGroup,
        new THREE.CylinderGeometry(0.075, 0.075, 0.018, 5),
        new THREE.MeshStandardMaterial({
          color: 0xf6c859,
          emissive: 0x704a09,
          emissiveIntensity: 0.55,
          roughness: 0.62,
          metalness: 0.18,
          transparent: true,
          opacity: 0
        }),
        0.22,
        0.05,
        0.12,
        Math.PI / 2,
        0,
        0.4
      );

      var sweatDrop = addMesh(
        headPivot,
        new THREE.SphereGeometry(0.08, 20, 20),
        materials.blue,
        -0.53,
        0.14,
        0.62,
        0,
        0,
        0.22,
        0.72,
        1.2,
        0.45
      );

      var bodyPivot = new THREE.Group();
      bodyPivot.position.set(0, 0.35, 0);
      bunnyGroup.add(bodyPivot);

      var torso = addMesh(
        bodyPivot,
        new THREE.SphereGeometry(0.34, 30, 30),
        materials.pinkSoft,
        0,
        0.08,
        0.02,
        0,
        0,
        0,
        0.98,
        1.15,
        0.82
      );

      addMesh(
        bodyPivot,
        new THREE.TorusGeometry(0.16, 0.055, 16, 32, Math.PI * 1.1),
        materials.pink,
        0,
        0.02,
        0.23,
        1.45,
        0,
        0
      );

      var armLeftPivot = new THREE.Group();
      armLeftPivot.position.set(-0.12, 0.12, 0.17);
      bodyPivot.add(armLeftPivot);

      var armRightPivot = new THREE.Group();
      armRightPivot.position.set(0.12, 0.12, 0.17);
      bodyPivot.add(armRightPivot);

      var armLeft = addCapsuleLike(
        armLeftPivot,
        materials.pink,
        0.08,
        0.28,
        -0.02,
        -0.02,
        0,
        0,
        0,
        0.82,
        1,
        1,
        0.9
      );
      var armRight = addCapsuleLike(
        armRightPivot,
        materials.pink,
        0.08,
        0.28,
        0.02,
        -0.02,
        0,
        0,
        0,
        -0.82,
        1,
        1,
        0.9
      );

      var legLeft = addCapsuleLike(
        bunnyGroup,
        materials.pink,
        0.11,
        0.2,
        -0.12,
        0.03,
        0.02,
        0,
        0,
        -0.05,
        0.9,
        1,
        0.9
      );
      var legRight = addCapsuleLike(
        bunnyGroup,
        materials.pink,
        0.11,
        0.2,
        0.12,
        0.03,
        0.02,
        0,
        0,
        0.05,
        0.9,
        1,
        0.9
      );

      var tail = addMesh(
        bunnyGroup,
        new THREE.SphereGeometry(0.1, 18, 18),
        materials.pink,
        0.18,
        0.22,
        -0.21,
        0,
        0,
        0,
        0.95,
        0.95,
        0.9
      );

      bunnyGroup.position.y = -0.02;

      var smokeGroup = new THREE.Group();
      headPivot.add(smokeGroup);

      var smokeStem = addCapsuleLike(
        smokeGroup,
        materials.white,
        0.028,
        0.34,
        0.41,
        -0.06,
        0.67,
        1.56,
        0.1,
        0.96
      );
      smokeStem.traverse(function (child) {
        child.castShadow = false;
        child.receiveShadow = false;
      });

      var puffOffsets = [
        { x: 0.7, y: -0.01, z: 0.83, s: 0.09 },
        { x: 0.79, y: 0.02, z: 0.88, s: 0.075 },
        { x: 0.75, y: 0.09, z: 0.85, s: 0.07 },
        { x: 0.84, y: 0.09, z: 0.89, s: 0.058 }
      ];

      var smokePuffs = [];
      for (var p = 0; p < puffOffsets.length; p++) {
        var puff = addMesh(
          smokeGroup,
          new THREE.SphereGeometry(0.08, 16, 16),
          materials.white,
          puffOffsets[p].x,
          puffOffsets[p].y,
          puffOffsets[p].z,
          0,
          0,
          0,
          puffOffsets[p].s / 0.08,
          puffOffsets[p].s / 0.08,
          puffOffsets[p].s / 0.08
        );
        puff.castShadow = false;
        puff.receiveShadow = false;
        smokePuffs.push(puff);
      }
      smokeGroup.visible = false;

      var lastW = 0;
      var lastH = 0;
      function handleResize() {
        var parent = canvas.parentElement;
        if (!parent) return;
        var w = parent.offsetWidth || 180;
        var h = parent.offsetHeight || 180;
        if (w === lastW && h === lastH) return;
        lastW = w;
        lastH = h;
        renderer.setSize(w, h);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      }

      handleResize();
      window.addEventListener("resize", handleResize);
      if (typeof ResizeObserver !== "undefined" && canvas.parentElement) {
        new ResizeObserver(handleResize).observe(canvas.parentElement);
      }

      var userYaw = 0;
      var targetYaw = 0;
      var userPitch = 0;
      var targetPitch = 0;
      var isDragging = false;
      var lastX = 0;
      var lastY = 0;

      function onDown(x, y) {
        isDragging = true;
        lastX = x;
        lastY = y;
        canvas.style.cursor = "grabbing";
      }

      function onMove(x, y) {
        if (!isDragging) return;
        targetYaw += (x - lastX) * 0.01;
        targetPitch += (y - lastY) * 0.008;
        targetYaw = Math.max(-0.9, Math.min(0.9, targetYaw));
        targetPitch = Math.max(-0.35, Math.min(0.35, targetPitch));
        lastX = x;
        lastY = y;
      }

      function onUp() {
        isDragging = false;
        canvas.style.cursor = "grab";
      }

      canvas.style.cursor = "grab";
      canvas.addEventListener("mousedown", function (e) {
        onDown(e.clientX, e.clientY);
        e.preventDefault();
      });
      window.addEventListener("mousemove", function (e) {
        onMove(e.clientX, e.clientY);
      });
      window.addEventListener("mouseup", onUp);
      canvas.addEventListener("touchstart", function (e) {
        if (e.touches[0]) onDown(e.touches[0].clientX, e.touches[0].clientY);
      }, { passive: true });
      canvas.addEventListener("touchmove", function (e) {
        if (e.touches[0]) {
          onMove(e.touches[0].clientX, e.touches[0].clientY);
          e.preventDefault();
        }
      }, { passive: false });
      canvas.addEventListener("touchend", onUp);

      var clock = new THREE.Clock();
      var isSpeaking = false;
      var speakBlend = 0;
      var currentExpression = "neutral";
      var expressionUntil = 0;
      var currentMode = "idle";
      var modeUntil = 0;
      var blinkTimer = 0;
      var blinkDuration = 0;
      var mouthOpen = 0;
      var gestureState = "";
      var gestureUntil = 0;
      var gesturePhase = 0;

      var expressionMap = {
        "\u{1F60A}": "happy",
        "\u{1F642}": "happy",
        "\u{1F600}": "happy",
        "\u{1F604}": "happy",
        "\u{1F605}": "shy",
        "\u{1F62E}": "surprised",
        "\u{1F632}": "surprised",
        "\u{1F4F7}": "surprised",
        "\u{2B50}": "excited",
        "\u{2728}": "excited",
        "\u{1F929}": "excited",
        "\u{1F4A6}": "nervous",
        "\u{1F613}": "nervous",
        "\u{1F633}": "shy"
      };

      function setExpression(name) {
        currentExpression = name || "neutral";
        expressionUntil = performance.now() + 2200;
      }

      function setMode(mode, duration) {
        currentMode = mode || "idle";
        modeUntil = duration ? performance.now() + duration : 0;
      }

      function triggerGesture(name, duration) {
        gestureState = name || "";
        gestureUntil = performance.now() + (duration || 1800);
        gesturePhase = 0;
      }

      function updateFace(now, dt, t) {
        if (currentExpression !== "neutral" && now > expressionUntil) {
          currentExpression = "neutral";
        }
        if (modeUntil && now > modeUntil) {
          currentMode = "idle";
          modeUntil = 0;
        }
        if (gestureUntil && now > gestureUntil) {
          gestureState = "";
          gestureUntil = 0;
          gesturePhase = 0;
        }

        if (blinkDuration > 0) {
          blinkDuration -= dt;
        } else {
          blinkTimer -= dt;
          if (blinkTimer <= 0) {
            blinkDuration = 0.11;
            blinkTimer = 2.6 + Math.random() * 2.4;
          }
        }

        var blink = blinkDuration > 0 ? Math.max(0.08, Math.abs(blinkDuration - 0.055) / 0.055) : 1;
        var eyeScaleY = blink;
        var eyebrowTiltLeft = 1.15;
        var eyebrowTiltRight = -1.15;
        var eyeOpacity = 1;
        var starOpacity = 0;
        var sweatOpacity = 0;
        var cheekScale = 1;
        var mouthSmile = 0.06;
        var mouthYOffset = 0.005;
        var tongueScale = 0.92;
        var tongueY = -0.1;
        var mouthSpeak = isSpeaking ? (0.4 + Math.sin(t * 18) * 0.25 + Math.sin(t * 11) * 0.15) : 0;

        switch (currentExpression) {
          case "happy":
            eyebrowTiltLeft = 1.25;
            eyebrowTiltRight = -1.25;
            cheekScale = 1.08;
            mouthSmile = 0.075;
            tongueScale = 1;
            break;
          case "excited":
            eyeOpacity = 0;
            starOpacity = 1;
            cheekScale = 1.1;
            mouthSmile = 0.04;
            mouthYOffset = -0.005;
            tongueScale = 1.15;
            tongueY = -0.12;
            break;
          case "nervous":
            eyebrowTiltLeft = 1.4;
            eyebrowTiltRight = -0.5;
            sweatOpacity = 0.96;
            cheekScale = 1.04;
            mouthSmile = 0.03;
            mouthYOffset = 0.01;
            break;
          case "surprised":
            eyebrowTiltLeft = 0.2;
            eyebrowTiltRight = -0.2;
            cheekScale = 1.02;
            mouthSmile = 0.025;
            mouthYOffset = -0.015;
            tongueScale = 1.12;
            tongueY = -0.14;
            break;
          case "shy":
            eyebrowTiltLeft = 1.05;
            eyebrowTiltRight = -1.35;
            cheekScale = 1.12;
            mouthSmile = 0.05;
            sweatOpacity = 0.4;
            break;
        }

        if (currentMode === "happy") {
          cheekScale += 0.1;
          mouthSmile += 0.015;
        } else if (currentMode === "nervous") {
          sweatOpacity = Math.max(sweatOpacity, 0.85);
        } else if (currentMode === "explaining") {
          mouthSpeak += 0.12;
        }

        mouthOpen += ((mouthSpeak > 0 ? mouthSpeak : 0) - mouthOpen) * Math.min(dt * 8, 1);

        eyeLeft.scale.y = eyeScaleY * (eyeOpacity ? 0.65 : 0.05);
        eyeRight.scale.y = eyeScaleY * (eyeOpacity ? 0.65 : 0.05);
        eyeLeft.material.opacity = eyeOpacity;
        eyeRight.material.opacity = eyeOpacity;

        starLeft.material.opacity += (starOpacity - starLeft.material.opacity) * Math.min(dt * 10, 1);
        starRight.material.opacity += (starOpacity - starRight.material.opacity) * Math.min(dt * 10, 1);
        sweatDrop.material.opacity += (sweatOpacity - sweatDrop.material.opacity) * Math.min(dt * 8, 1);

        cheekLeft.scale.set(1.2 * cheekScale, 1 * cheekScale, 0.65);
        cheekRight.scale.set(1.2 * cheekScale, 1 * cheekScale, 0.65);

        eyeLeft.rotation.z = eyebrowTiltLeft;
        eyeRight.rotation.z = eyebrowTiltRight;

        mouthLeft.position.set(-0.05, mouthYOffset + mouthOpen * -0.01, 0);
        mouthRight.position.set(0.05, mouthYOffset + mouthOpen * -0.01, 0);
        mouthLeft.rotation.z = -0.15 - mouthOpen * 0.12;
        mouthRight.rotation.z = 0.15 + mouthOpen * 0.12;
        mouthLeft.scale.set(0.72 + mouthSmile * 3.5, 1 + mouthOpen * 0.45, 1);
        mouthRight.scale.set(0.72 + mouthSmile * 3.5, 1 + mouthOpen * 0.45, 1);
        tongue.scale.set(0.8, tongueScale + mouthOpen * 0.4, 0.8);
        tongue.position.y = tongueY - mouthOpen * 0.04;

        smokeGroup.visible = currentExpression === "surprised" || currentMode === "explaining";
        if (smokeGroup.visible) {
          smokeGroup.position.x = Math.sin(t * 1.6) * 0.02;
          for (var si = 0; si < smokePuffs.length; si++) {
            smokePuffs[si].position.y = puffOffsets[si].y + Math.sin(t * 2 + si * 0.8) * 0.015;
            var puffScale = puffOffsets[si].s / 0.08 + Math.sin(t * 1.8 + si) * 0.08;
            smokePuffs[si].scale.set(puffScale, puffScale, puffScale);
          }
        }
      }

      if (loadingBadge) loadingBadge.style.display = "none";
      canvas.style.display = "block";
      if (avatar2d) avatar2d.style.display = "none";

      function animate() {
        requestAnimationFrame(animate);
        var dt = clock.getDelta();
        var t = clock.getElapsedTime();
        var now = performance.now();

        particles.rotation.y = t * 0.03;
        particles.position.y = Math.sin(t * 0.2) * 0.05;

        var targetSpeak = isSpeaking ? 1 : 0;
        speakBlend += (targetSpeak - speakBlend) * Math.min(dt * 5, 1);
        userYaw += (targetYaw - userYaw) * Math.min(dt * 8, 1);
        userPitch += (targetPitch - userPitch) * Math.min(dt * 8, 1);

        var modeBounce = 0;
        var modeTilt = 0;
        var nervousShake = 0;
        var explainReach = 0;
        var happyHop = 0;
        var waveLift = 0;
        var waveSwing = 0;

        if (currentMode === "happy") {
          happyHop = Math.abs(Math.sin(t * 3.1)) * 0.05;
          modeBounce = happyHop;
          modeTilt = Math.sin(t * 2.8) * 0.05;
        } else if (currentMode === "nervous") {
          nervousShake = Math.sin(t * 18) * 0.012;
          modeTilt = Math.sin(t * 7) * 0.035;
        } else if (currentMode === "explaining") {
          explainReach = 0.22 + Math.sin(t * 2.6) * 0.08;
          modeTilt = Math.sin(t * 1.4) * 0.03;
        }

        if (gestureState === "wave") {
          gesturePhase += dt * 5.4;
          waveLift = 0.58;
          waveSwing = Math.sin(gesturePhase * 2.6) * 0.5;
        }

        bunnyGroup.rotation.y = userYaw + Math.sin(t * 0.45) * 0.035 + nervousShake;
        bunnyGroup.rotation.x = userPitch * 0.75;
        bunnyGroup.rotation.z = modeTilt * 0.4;
        bunnyGroup.position.y = -0.02 + Math.sin(t * 1.7) * 0.02 + modeBounce;
        bunnyGroup.position.x = nervousShake;

        headPivot.rotation.z = Math.sin(t * 0.65) * 0.03 + speakBlend * Math.sin(t * 2.1) * 0.04 + modeTilt;
        headPivot.rotation.x = Math.sin(t * 0.5) * 0.02 + speakBlend * 0.03;
        bodyPivot.rotation.z = Math.sin(t * 0.65) * -0.018 - modeTilt * 0.35;
        torso.scale.y = 1.15 + Math.sin(t * 1.7) * 0.02 + happyHop * 0.12;

        var leftArmBaseZ = 0.88;
        var rightArmBaseZ = -0.88;
        var leftArmBaseX = -0.25;
        var rightArmBaseX = -0.25;

        if (currentMode === "explaining") {
          rightArmBaseZ = -0.45;
          rightArmBaseX = -0.05;
        }
        if (currentMode === "happy") {
          leftArmBaseZ = 0.72;
          rightArmBaseZ = -0.72;
        }
        if (currentMode === "nervous") {
          leftArmBaseZ = 0.96;
          rightArmBaseZ = -0.96;
          leftArmBaseX = -0.36;
          rightArmBaseX = -0.36;
        }
        if (gestureState === "wave") {
          rightArmBaseZ = -0.08 - waveSwing * 0.18;
          rightArmBaseX = -0.7;
        }

        armLeftPivot.rotation.z = leftArmBaseZ + Math.sin(t * 1.1) * 0.04 + speakBlend * 0.1;
        armRightPivot.rotation.z = rightArmBaseZ - Math.sin(t * 1.1) * 0.04 - speakBlend * 0.1 - explainReach * 0.4;
        armLeftPivot.rotation.x = leftArmBaseX + speakBlend * Math.sin(t * 2.6) * 0.08;
        armRightPivot.rotation.x = rightArmBaseX - speakBlend * Math.sin(t * 2.3) * 0.08 - explainReach * 0.22 - waveLift;
        armLeft.rotation.x = Math.sin(t * 1.5) * 0.04;
        armRight.rotation.x = -Math.sin(t * 1.45) * 0.04 + waveSwing * 0.06;

        legLeft.rotation.x = Math.sin(t * 1.7) * (0.04 + happyHop * 0.25);
        legRight.rotation.x = -Math.sin(t * 1.7) * (0.04 + happyHop * 0.25);
        earLeft.rotation.z = -0.1 + Math.sin(t * 0.8) * 0.02 + happyHop * 0.1;
        earRight.rotation.z = 0.16 - Math.sin(t * 0.75) * 0.02 - happyHop * 0.1;
        tail.scale.setScalar(0.95 + Math.sin(t * 2) * 0.03 + happyHop * 0.05);

        updateFace(now, dt, t);
        renderer.render(scene, camera);
      }

      animate();

      window.avatar3D = {
        setSpeaking: function (val) {
          isSpeaking = !!val;
          if (val) setMode("explaining", 2400);
        },
        setExpression: function (expr) {
          setExpression(expressionMap[expr] || "neutral");
        },
        setMode: function (mode, duration) {
          setMode(mode, duration);
        },
        triggerGesture: function (name, duration) {
          triggerGesture(name, duration);
        },
        rotateTo: function (yaw, pitch) {
          targetYaw = yaw || 0;
          targetPitch = pitch || 0;
        }
      };
    } catch (error) {
      console.error("[avatar3D] bunny init failed:", error);
      fallback2d();
    }
  }

  if (document.readyState === "complete" || document.readyState === "interactive") {
    setTimeout(init, 0);
  } else {
    window.addEventListener("DOMContentLoaded", init);
  }
})();
