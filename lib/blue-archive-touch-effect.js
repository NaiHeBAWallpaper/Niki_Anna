/*! blue-archive-touch-effect 2.0.0 (MIT) by ZM-Kimu. See blue-archive-touch-effect.LICENSE.txt. Bundles OGL 1.0.11 (Unlicense). */
var BlueArchiveTouchEffect = (function(exports) {
	Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
	//#region packages/touch-effect/src/config/index.ts
	var white = () => ({
		r: 1,
		g: 1,
		b: 1
	});
	var layer = () => ({
		enabled: true,
		tint: white(),
		intensity: 1,
		opacity: 1
	});
	var defaultTouchEffectConfig = {
		performance: {
			maxFps: "display",
			pixelRatioCap: 2
		},
		appearance: {
			tint: white(),
			intensity: 1,
			opacity: 1
		},
		click: {
			enabled: true,
			scale: 1,
			playbackRate: 1,
			layers: {
				dissolveRing: layer(),
				core: layer(),
				particles: layer()
			}
		},
		swipe: {
			particles: {
				...layer(),
				scale: 1,
				speed: 1,
				lifetime: 1,
				density: 5
			},
			trail: {
				...layer(),
				duration: .3,
				width: .005
			}
		},
		bloom: {
			enabled: true,
			intensity: 1.7,
			threshold: 1
		},
		input: {
			pointerCapture: true,
			slideThreshold: .005
		}
	};
	var clone = (value) => structuredClone(value);
	var record = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
	var mergeKnown = (target, patch) => {
		Object.entries(patch).forEach(([key, value]) => {
			if (!(key in target) || value === void 0) return;
			const current = target[key];
			if (record(current)) {
				if (record(value)) mergeKnown(current, value);
				return;
			}
			target[key] = clone(value);
		});
	};
	var finite$1 = (value, fallback) => typeof value === "number" && Number.isFinite(value) ? value : fallback;
	var nonNegative = (value, fallback) => Math.max(0, finite$1(value, fallback));
	var positive = (value, fallback) => Math.max(.01, finite$1(value, fallback));
	var unit = (value, fallback) => Math.min(1, Math.max(0, finite$1(value, fallback)));
	var constrainColor = (color, fallback) => {
		color.r = unit(color.r, fallback.r);
		color.g = unit(color.g, fallback.g);
		color.b = unit(color.b, fallback.b);
	};
	var constrainLayer = (value, fallback) => {
		value.enabled = Boolean(value.enabled);
		constrainColor(value.tint, fallback.tint);
		value.intensity = nonNegative(value.intensity, fallback.intensity);
		value.opacity = unit(value.opacity, fallback.opacity);
	};
	var constrainTouchEffectConfig = (config) => {
		const defaults = defaultTouchEffectConfig;
		config.performance.maxFps = config.performance.maxFps === "display" ? "display" : Math.max(1, Math.round(finite$1(config.performance.maxFps, 60)));
		config.performance.pixelRatioCap = Math.max(.25, finite$1(config.performance.pixelRatioCap, defaults.performance.pixelRatioCap));
		constrainColor(config.appearance.tint, defaults.appearance.tint);
		config.appearance.intensity = nonNegative(config.appearance.intensity, defaults.appearance.intensity);
		config.appearance.opacity = unit(config.appearance.opacity, defaults.appearance.opacity);
		config.click.enabled = Boolean(config.click.enabled);
		config.click.scale = nonNegative(config.click.scale, defaults.click.scale);
		config.click.playbackRate = positive(config.click.playbackRate, defaults.click.playbackRate);
		constrainLayer(config.click.layers.dissolveRing, defaults.click.layers.dissolveRing);
		constrainLayer(config.click.layers.core, defaults.click.layers.core);
		constrainLayer(config.click.layers.particles, defaults.click.layers.particles);
		constrainLayer(config.swipe.particles, defaults.swipe.particles);
		config.swipe.particles.scale = nonNegative(config.swipe.particles.scale, defaults.swipe.particles.scale);
		config.swipe.particles.speed = nonNegative(config.swipe.particles.speed, defaults.swipe.particles.speed);
		config.swipe.particles.lifetime = nonNegative(config.swipe.particles.lifetime, defaults.swipe.particles.lifetime);
		config.swipe.particles.density = nonNegative(config.swipe.particles.density, defaults.swipe.particles.density);
		constrainLayer(config.swipe.trail, defaults.swipe.trail);
		config.swipe.trail.duration = nonNegative(config.swipe.trail.duration, defaults.swipe.trail.duration);
		config.swipe.trail.width = nonNegative(config.swipe.trail.width, defaults.swipe.trail.width);
		config.bloom.enabled = Boolean(config.bloom.enabled);
		config.bloom.intensity = nonNegative(config.bloom.intensity, defaults.bloom.intensity);
		config.bloom.threshold = nonNegative(config.bloom.threshold, defaults.bloom.threshold);
		config.input.pointerCapture = Boolean(config.input.pointerCapture);
		config.input.slideThreshold = nonNegative(config.input.slideThreshold, defaults.input.slideThreshold);
		return config;
	};
	var createTouchEffectConfig = (patch) => {
		const config = clone(defaultTouchEffectConfig);
		if (patch) mergeKnown(config, patch);
		return constrainTouchEffectConfig(config);
	};
	var mergeTouchEffectConfig = (config, patch) => {
		mergeKnown(config, patch);
		return constrainTouchEffectConfig(config);
	};
	var unity_scene_default = {
		schema: "unity-fx-scene-v1",
		unityVersion: "2021.3.45f1",
		scenePath: "Assets/ReverseEngineering/FXTouch/Rebuilt/Scenes/FXTouchPreview.unity",
		sceneGuid: "433422dc528caad4f94ffd9ea3ad33ae",
		activeColorSpace: "Linear",
		prefabPath: "Assets/ReverseEngineering/FXTouch/Rebuilt/Prefabs/FX_Touch_Rebuilt.prefab",
		prefabGuid: "e0c848aca1d21e746889c8b625460def",
		rootTransform: {
			"position": {
				"x": 0,
				"y": 0,
				"z": 0
			},
			"rotation": {
				"x": 0,
				"y": 0,
				"z": 0
			},
			"scale": {
				"x": 1,
				"y": 1,
				"z": 1
			}
		},
		camera: {
			"background": {
				"r": .014999999664723873,
				"g": .02500000037252903,
				"b": .05999999865889549,
				"a": 1
			},
			"orthographic": true,
			"allowHdr": true,
			"allowMsaa": true,
			"orthographicSize": .5,
			"nearClip": .009999999776482582,
			"farClip": 100,
			"clearFlags": "SolidColor"
		},
		bloom: {
			"enabled": true,
			"intensity": 1.7000000476837158,
			"threshold": 1,
			"softKnee": 0,
			"clamp": 65472,
			"anamorphicRatio": 0,
			"diffusion": 7,
			"injectionPoint": 500,
			"color": {
				"r": 1,
				"g": 1,
				"b": 1,
				"a": 1
			},
			"shader": "Hidden/BlueArchive/MXFinalBloomRebuilt",
			"shaderPath": "Assets/ReverseEngineering/FXTouch/Rebuilt/Shaders/MXFinalBloomRebuilt.shader",
			"shaderGuid": "de788bb2809972e46941ce8aceb88cc5",
			"shaderSha256": "c95272e6f98c646460436fdb15ffd5a8593c6af1289fa903b9dd0d9b4b677257",
			"rendererDataPath": "Assets/ReverseEngineering/Settings/FXTouchRenderer.asset",
			"rendererDataGuid": "a23937949da58924e9f31843aae9f7bf",
			"pipelineAssetPath": "Assets/ReverseEngineering/Settings/FXTouchURP.asset",
			"pipelineAssetGuid": "26846571ebe115b459c08f14281fa27a"
		},
		runtimeFormats: {
			"graphicsDeviceType": "Direct3D11",
			"hdrDefault": "R16G16B16A16_SFloat",
			"ldrDefault": "R8G8B8A8_SRGB",
			"argb32Default": "R8G8B8A8_SRGB",
			"argb32Linear": "R8G8B8A8_UNorm",
			"argb32Srgb": "R8G8B8A8_SRGB",
			"graphicsUvStartsAtTop": true,
			"hdrDefaultRenderSupported": true,
			"argb32DefaultRenderSupported": true
		},
		particles: [
			{
				"id": ":ParticleSystem",
				"name": "FX_Touch_Preview",
				"path": "",
				"transform": {
					"position": {
						"x": 0,
						"y": 0,
						"z": 0
					},
					"rotation": {
						"x": 0,
						"y": 0,
						"z": 0
					},
					"scale": {
						"x": 1,
						"y": 1,
						"z": 1
					}
				},
				"main": {
					"duration": 1,
					"simulationSpeed": 1,
					"loop": false,
					"prewarm": false,
					"playOnAwake": false,
					"useUnscaledTime": true,
					"startSize3D": false,
					"startRotation3D": false,
					"simulationSpace": "Local",
					"scalingMode": "Local",
					"maxParticles": 1e3,
					"startDelay": {
						"mode": "Constant",
						"constant": 0,
						"constantMin": 0,
						"constantMax": 0,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					},
					"startLifetime": {
						"mode": "Constant",
						"constant": 9999999747378752e-20,
						"constantMin": 0,
						"constantMax": 9999999747378752e-20,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					},
					"startSpeed": {
						"mode": "Constant",
						"constant": 0,
						"constantMin": 0,
						"constantMax": 0,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					},
					"startSize": {
						"mode": "Constant",
						"constant": 1,
						"constantMin": 0,
						"constantMax": 1,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					},
					"startSizeX": {
						"mode": "Constant",
						"constant": 1,
						"constantMin": 0,
						"constantMax": 1,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					},
					"startSizeY": {
						"mode": "Constant",
						"constant": 1,
						"constantMin": 0,
						"constantMax": 1,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					},
					"startSizeZ": {
						"mode": "Constant",
						"constant": 1,
						"constantMin": 0,
						"constantMax": 1,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					},
					"startRotation": {
						"mode": "Constant",
						"constant": 0,
						"constantMin": 0,
						"constantMax": 0,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					},
					"startRotationX": {
						"mode": "Constant",
						"constant": 0,
						"constantMin": 0,
						"constantMax": 0,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					},
					"startRotationY": {
						"mode": "Constant",
						"constant": 0,
						"constantMin": 0,
						"constantMax": 0,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					},
					"startRotationZ": {
						"mode": "Constant",
						"constant": 0,
						"constantMin": 0,
						"constantMax": 0,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					},
					"gravityModifier": {
						"mode": "Constant",
						"constant": 0,
						"constantMin": 0,
						"constantMax": 0,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					},
					"startColor": {
						"mode": "Color",
						"color": {
							"r": 1,
							"g": 1,
							"b": 1,
							"a": 1
						},
						"colorMin": {
							"r": -0xeec2400000000000,
							"g": 13872854796815689e-59,
							"b": -0xeeb9180000000000,
							"a": 13872854796815689e-59
						},
						"colorMax": {
							"r": 1,
							"g": 1,
							"b": 1,
							"a": 1
						},
						"gradientMin": {
							"mode": "Blend",
							"colors": [],
							"alphas": []
						},
						"gradientMax": {
							"mode": "Blend",
							"colors": [],
							"alphas": []
						}
					}
				},
				"emission": {
					"enabled": false,
					"rateOverTime": {
						"mode": "Constant",
						"constant": 10,
						"constantMin": 0,
						"constantMax": 10,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					},
					"rateOverDistance": {
						"mode": "Constant",
						"constant": 0,
						"constantMin": 0,
						"constantMax": 0,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					},
					"bursts": []
				},
				"shape": {
					"enabled": false,
					"alignToDirection": false,
					"shapeType": "Cone",
					"meshShapeType": "Vertex",
					"meshId": "",
					"position": {
						"x": 0,
						"y": 0,
						"z": 0
					},
					"rotation": {
						"x": 0,
						"y": 0,
						"z": 0
					},
					"scale": {
						"x": 1,
						"y": 1,
						"z": 1
					},
					"randomDirectionAmount": 0,
					"sphericalDirectionAmount": 0,
					"randomPositionAmount": 0
				},
				"sizeOverLifetime": {
					"enabled": false,
					"separateAxes": false,
					"size": {
						"mode": "Curve",
						"constant": 0,
						"constantMin": 0,
						"constantMax": 0,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": [{
								"time": 0,
								"value": 0,
								"inTangent": 0,
								"outTangent": 1,
								"inWeight": .3333333432674408,
								"outWeight": .3333333432674408,
								"weightedMode": 0
							}, {
								"time": 1,
								"value": 1,
								"inTangent": 1,
								"outTangent": 0,
								"inWeight": .3333333432674408,
								"outWeight": .3333333432674408,
								"weightedMode": 0
							}]
						}
					},
					"x": {
						"mode": "Curve",
						"constant": 0,
						"constantMin": 0,
						"constantMax": 0,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": [{
								"time": 0,
								"value": 0,
								"inTangent": 0,
								"outTangent": 1,
								"inWeight": .3333333432674408,
								"outWeight": .3333333432674408,
								"weightedMode": 0
							}, {
								"time": 1,
								"value": 1,
								"inTangent": 1,
								"outTangent": 0,
								"inWeight": .3333333432674408,
								"outWeight": .3333333432674408,
								"weightedMode": 0
							}]
						}
					},
					"y": {
						"mode": "Curve",
						"constant": 0,
						"constantMin": 0,
						"constantMax": 0,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": [{
								"time": 0,
								"value": 0,
								"inTangent": 0,
								"outTangent": 1,
								"inWeight": .3333333432674408,
								"outWeight": .3333333432674408,
								"weightedMode": 0
							}, {
								"time": 1,
								"value": 1,
								"inTangent": 1,
								"outTangent": 0,
								"inWeight": .3333333432674408,
								"outWeight": .3333333432674408,
								"weightedMode": 0
							}]
						}
					},
					"z": {
						"mode": "Curve",
						"constant": 0,
						"constantMin": 0,
						"constantMax": 0,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": [{
								"time": 0,
								"value": 0,
								"inTangent": 0,
								"outTangent": 1,
								"inWeight": .3333333432674408,
								"outWeight": .3333333432674408,
								"weightedMode": 0
							}, {
								"time": 1,
								"value": 1,
								"inTangent": 1,
								"outTangent": 0,
								"inWeight": .3333333432674408,
								"outWeight": .3333333432674408,
								"weightedMode": 0
							}]
						}
					}
				},
				"rotationOverLifetime": {
					"enabled": false,
					"separateAxes": false,
					"x": {
						"mode": "Constant",
						"constant": 0,
						"constantMin": 0,
						"constantMax": 0,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					},
					"y": {
						"mode": "Constant",
						"constant": 0,
						"constantMin": 0,
						"constantMax": 0,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					},
					"z": {
						"mode": "Constant",
						"constant": .7853981852531433,
						"constantMin": 0,
						"constantMax": .7853981852531433,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					}
				},
				"colorOverLifetime": {
					"enabled": false,
					"color": {
						"mode": "Gradient",
						"color": {
							"r": -0xeeb8e00000000000,
							"g": 13872854796815689e-59,
							"b": -18858356736,
							"a": 45906537691281007e-57
						},
						"colorMin": {
							"r": -0xeec2680000000000,
							"g": 13872854796815689e-59,
							"b": -0xeeb9180000000000,
							"a": 13872854796815689e-59
						},
						"colorMax": {
							"r": -0xeeb8e00000000000,
							"g": 13872854796815689e-59,
							"b": -18858356736,
							"a": 45906537691281007e-57
						},
						"gradientMin": {
							"mode": "Blend",
							"colors": [],
							"alphas": []
						},
						"gradientMax": {
							"mode": "Blend",
							"colors": [{
								"time": 0,
								"color": {
									"r": 1,
									"g": 1,
									"b": 1,
									"a": 1
								}
							}, {
								"time": 1,
								"color": {
									"r": 1,
									"g": 1,
									"b": 1,
									"a": 1
								}
							}],
							"alphas": [{
								"time": 0,
								"alpha": 1
							}, {
								"time": 1,
								"alpha": 1
							}]
						}
					}
				},
				"textureSheetAnimation": {
					"enabled": false,
					"tilesX": 1,
					"tilesY": 1,
					"rowIndex": 0,
					"cycleCount": 1,
					"mode": "Grid",
					"timeMode": "Lifetime",
					"animation": "WholeSheet",
					"rowMode": "Random",
					"frameOverTime": {
						"mode": "Curve",
						"constant": 0,
						"constantMin": 0,
						"constantMax": 0,
						"multiplier": .9998999834060669,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": [{
								"time": 0,
								"value": 0,
								"inTangent": 0,
								"outTangent": 1,
								"inWeight": .3333333432674408,
								"outWeight": .3333333432674408,
								"weightedMode": 0
							}, {
								"time": 1,
								"value": 1,
								"inTangent": 1,
								"outTangent": 0,
								"inWeight": .3333333432674408,
								"outWeight": .3333333432674408,
								"weightedMode": 0
							}]
						}
					},
					"startFrame": {
						"mode": "Constant",
						"constant": 0,
						"constantMin": 0,
						"constantMax": 0,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					}
				},
				"customData": {
					"enabled": false,
					"mode": "Disabled",
					"componentCount": 4,
					"vectors": [
						{
							"mode": "Constant",
							"constant": 0,
							"constantMin": 0,
							"constantMax": 0,
							"multiplier": 1,
							"curveMin": {
								"preWrapMode": "ClampForever",
								"postWrapMode": "ClampForever",
								"keys": []
							},
							"curveMax": {
								"preWrapMode": "ClampForever",
								"postWrapMode": "ClampForever",
								"keys": []
							}
						},
						{
							"mode": "Constant",
							"constant": 0,
							"constantMin": 0,
							"constantMax": 0,
							"multiplier": 1,
							"curveMin": {
								"preWrapMode": "ClampForever",
								"postWrapMode": "ClampForever",
								"keys": []
							},
							"curveMax": {
								"preWrapMode": "ClampForever",
								"postWrapMode": "ClampForever",
								"keys": []
							}
						},
						{
							"mode": "Constant",
							"constant": 0,
							"constantMin": 0,
							"constantMax": 0,
							"multiplier": 1,
							"curveMin": {
								"preWrapMode": "ClampForever",
								"postWrapMode": "ClampForever",
								"keys": []
							},
							"curveMax": {
								"preWrapMode": "ClampForever",
								"postWrapMode": "ClampForever",
								"keys": []
							}
						},
						{
							"mode": "Constant",
							"constant": 0,
							"constantMin": 0,
							"constantMax": 0,
							"multiplier": 1,
							"curveMin": {
								"preWrapMode": "ClampForever",
								"postWrapMode": "ClampForever",
								"keys": []
							},
							"curveMax": {
								"preWrapMode": "ClampForever",
								"postWrapMode": "ClampForever",
								"keys": []
							}
						}
					],
					"color": {
						"mode": "Color",
						"color": {
							"r": 1,
							"g": 1,
							"b": 1,
							"a": 1
						},
						"colorMin": {
							"r": 9918370912312555e-54,
							"g": 9183691146944018e-54,
							"b": 0,
							"a": 0
						},
						"colorMax": {
							"r": 1,
							"g": 1,
							"b": 1,
							"a": 1
						},
						"gradientMin": {
							"mode": "Blend",
							"colors": [],
							"alphas": []
						},
						"gradientMax": {
							"mode": "Blend",
							"colors": [],
							"alphas": []
						}
					}
				},
				"renderer": {
					"enabled": false,
					"enableGpuInstancing": true,
					"applyActiveColorSpace": true,
					"allowRoll": true,
					"useCustomVertexStreams": false,
					"renderMode": "Billboard",
					"alignment": "View",
					"sortMode": "None",
					"meshId": "",
					"pivot": {
						"x": 0,
						"y": 0,
						"z": 0
					},
					"flip": {
						"x": 0,
						"y": 0,
						"z": 0
					},
					"minParticleSize": 0,
					"maxParticleSize": .5,
					"sortingFudge": 0,
					"sortingLayerId": 0,
					"sortingOrder": 0,
					"sortingLayerName": "Default",
					"vertexStreams": [
						"Position",
						"Normal",
						"Color",
						"UV"
					],
					"material": {
						"id": "",
						"name": "",
						"assetPath": "",
						"guid": "",
						"shader": "",
						"shaderPath": "",
						"shaderGuid": "",
						"shaderSha256": "",
						"blend": "",
						"renderQueue": 0,
						"color": {
							"r": 0,
							"g": 0,
							"b": 0,
							"a": 0
						},
						"multiply": 0,
						"rgbRgba": 0,
						"ignoreMainTextureRgb": 0,
						"customDataOffset": 0,
						"cull": 0,
						"zTest": 0,
						"zWrite": 0,
						"zOffsetFactor": 0,
						"zOffsetUnits": 0,
						"textureIds": [],
						"textureScaleOffsets": [],
						"keywords": []
					}
				}
			},
			{
				"id": "MeshTri:ParticleSystem",
				"name": "MeshTri",
				"path": "MeshTri",
				"transform": {
					"position": {
						"x": 0,
						"y": 0,
						"z": 0
					},
					"rotation": {
						"x": 0,
						"y": 0,
						"z": 0
					},
					"scale": {
						"x": 1,
						"y": 1,
						"z": 1
					}
				},
				"main": {
					"duration": 1,
					"simulationSpeed": 1,
					"loop": false,
					"prewarm": false,
					"playOnAwake": false,
					"useUnscaledTime": true,
					"startSize3D": false,
					"startRotation3D": false,
					"simulationSpace": "World",
					"scalingMode": "Local",
					"maxParticles": 3,
					"startDelay": {
						"mode": "Constant",
						"constant": 0,
						"constantMin": 0,
						"constantMax": 0,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					},
					"startLifetime": {
						"mode": "Constant",
						"constant": .6000000238418579,
						"constantMin": 0,
						"constantMax": .6000000238418579,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					},
					"startSpeed": {
						"mode": "Constant",
						"constant": 0,
						"constantMin": 0,
						"constantMax": 0,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					},
					"startSize": {
						"mode": "TwoConstants",
						"constant": .11999999731779099,
						"constantMin": .14000000059604645,
						"constantMax": .11999999731779099,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					},
					"startSizeX": {
						"mode": "TwoConstants",
						"constant": .11999999731779099,
						"constantMin": .14000000059604645,
						"constantMax": .11999999731779099,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					},
					"startSizeY": {
						"mode": "TwoConstants",
						"constant": 1,
						"constantMin": 1,
						"constantMax": 1,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					},
					"startSizeZ": {
						"mode": "TwoConstants",
						"constant": 1,
						"constantMin": 1,
						"constantMax": 1,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					},
					"startRotation": {
						"mode": "TwoConstants",
						"constant": 6.283185005187988,
						"constantMin": 0,
						"constantMax": 6.283185005187988,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					},
					"startRotationX": {
						"mode": "TwoConstants",
						"constant": 3.1415927410125732,
						"constantMin": 0,
						"constantMax": 3.1415927410125732,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					},
					"startRotationY": {
						"mode": "TwoConstants",
						"constant": 3.1415927410125732,
						"constantMin": 0,
						"constantMax": 3.1415927410125732,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					},
					"startRotationZ": {
						"mode": "TwoConstants",
						"constant": 6.283185005187988,
						"constantMin": 0,
						"constantMax": 6.283185005187988,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					},
					"gravityModifier": {
						"mode": "Constant",
						"constant": 0,
						"constantMin": 0,
						"constantMax": 0,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					},
					"startColor": {
						"mode": "Color",
						"color": {
							"r": 1,
							"g": 1,
							"b": 1,
							"a": 1
						},
						"colorMin": {
							"r": -0xeec2400000000000,
							"g": 13872854796815689e-59,
							"b": -0xeeb9180000000000,
							"a": 13872854796815689e-59
						},
						"colorMax": {
							"r": 1,
							"g": 1,
							"b": 1,
							"a": 1
						},
						"gradientMin": {
							"mode": "Blend",
							"colors": [],
							"alphas": []
						},
						"gradientMax": {
							"mode": "Blend",
							"colors": [],
							"alphas": []
						}
					}
				},
				"emission": {
					"enabled": true,
					"rateOverTime": {
						"mode": "Constant",
						"constant": 0,
						"constantMin": 0,
						"constantMax": 0,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					},
					"rateOverDistance": {
						"mode": "Constant",
						"constant": 0,
						"constantMin": 0,
						"constantMax": 0,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					},
					"bursts": [{
						"time": 0,
						"repeatInterval": .009999999776482582,
						"probability": 1,
						"cycleCount": 1,
						"count": {
							"mode": "Constant",
							"constant": 2,
							"constantMin": 0,
							"constantMax": 2,
							"multiplier": 1,
							"curveMin": {
								"preWrapMode": "ClampForever",
								"postWrapMode": "ClampForever",
								"keys": []
							},
							"curveMax": {
								"preWrapMode": "ClampForever",
								"postWrapMode": "ClampForever",
								"keys": []
							}
						}
					}]
				},
				"shape": {
					"enabled": false,
					"alignToDirection": false,
					"shapeType": "Rectangle",
					"meshShapeType": "Vertex",
					"meshId": "",
					"position": {
						"x": 0,
						"y": 0,
						"z": 0
					},
					"rotation": {
						"x": 0,
						"y": 0,
						"z": 0
					},
					"scale": {
						"x": .009999999776482582,
						"y": .009999999776482582,
						"z": 1
					},
					"randomDirectionAmount": 0,
					"sphericalDirectionAmount": 1,
					"randomPositionAmount": 0
				},
				"sizeOverLifetime": {
					"enabled": true,
					"separateAxes": false,
					"size": {
						"mode": "Curve",
						"constant": 0,
						"constantMin": 0,
						"constantMax": 0,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": [
								{
									"time": .00720977783203125,
									"value": .4205089807510376,
									"inTangent": 2.4004733562469482,
									"outTangent": 2.4004733562469482,
									"inWeight": .3333333432674408,
									"outWeight": .5375337600708008,
									"weightedMode": 0
								},
								{
									"time": .21392822265625,
									"value": .7159773111343384,
									"inTangent": .9115744829177856,
									"outTangent": .9115744829177856,
									"inWeight": 0,
									"outWeight": .16515257954597473,
									"weightedMode": 0
								},
								{
									"time": 1,
									"value": 1,
									"inTangent": 0,
									"outTangent": 0,
									"inWeight": .3333333432674408,
									"outWeight": .3333333432674408,
									"weightedMode": 0
								}
							]
						}
					},
					"x": {
						"mode": "Curve",
						"constant": 0,
						"constantMin": 0,
						"constantMax": 0,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": [
								{
									"time": .00720977783203125,
									"value": .4205089807510376,
									"inTangent": 2.4004733562469482,
									"outTangent": 2.4004733562469482,
									"inWeight": .3333333432674408,
									"outWeight": .5375337600708008,
									"weightedMode": 0
								},
								{
									"time": .21392822265625,
									"value": .7159773111343384,
									"inTangent": .9115744829177856,
									"outTangent": .9115744829177856,
									"inWeight": 0,
									"outWeight": .16515257954597473,
									"weightedMode": 0
								},
								{
									"time": 1,
									"value": 1,
									"inTangent": 0,
									"outTangent": 0,
									"inWeight": .3333333432674408,
									"outWeight": .3333333432674408,
									"weightedMode": 0
								}
							]
						}
					},
					"y": {
						"mode": "Curve",
						"constant": 0,
						"constantMin": 0,
						"constantMax": 0,
						"multiplier": 2.34818172454834,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": [{
								"time": 0,
								"value": 0,
								"inTangent": 13.952264785766602,
								"outTangent": 13.952264785766602,
								"inWeight": 0,
								"outWeight": .39992058277130127,
								"weightedMode": 0
							}, {
								"time": .07908168435096741,
								"value": .9972414374351501,
								"inTangent": 0,
								"outTangent": 0,
								"inWeight": .3333333432674408,
								"outWeight": .1394767165184021,
								"weightedMode": 0
							}]
						}
					},
					"z": {
						"mode": "Curve",
						"constant": 0,
						"constantMin": 0,
						"constantMax": 0,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": [{
								"time": 0,
								"value": 0,
								"inTangent": 0,
								"outTangent": 1,
								"inWeight": .3333333432674408,
								"outWeight": .3333333432674408,
								"weightedMode": 0
							}, {
								"time": 1,
								"value": 1,
								"inTangent": 1,
								"outTangent": 0,
								"inWeight": .3333333432674408,
								"outWeight": .3333333432674408,
								"weightedMode": 0
							}]
						}
					}
				},
				"rotationOverLifetime": {
					"enabled": true,
					"separateAxes": false,
					"x": {
						"mode": "TwoCurves",
						"constant": 0,
						"constantMin": 0,
						"constantMax": 0,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": [{
								"time": 0,
								"value": 0,
								"inTangent": 0,
								"outTangent": 0,
								"inWeight": .3333333432674408,
								"outWeight": .3333333432674408,
								"weightedMode": 0
							}, {
								"time": 1,
								"value": 0,
								"inTangent": 0,
								"outTangent": 0,
								"inWeight": .3333333432674408,
								"outWeight": .3333333432674408,
								"weightedMode": 0
							}]
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": [{
								"time": 0,
								"value": 0,
								"inTangent": 0,
								"outTangent": 0,
								"inWeight": .3333333432674408,
								"outWeight": .3333333432674408,
								"weightedMode": 0
							}, {
								"time": 1,
								"value": 0,
								"inTangent": 0,
								"outTangent": 0,
								"inWeight": .3333333432674408,
								"outWeight": .3333333432674408,
								"weightedMode": 0
							}]
						}
					},
					"y": {
						"mode": "TwoCurves",
						"constant": 0,
						"constantMin": 0,
						"constantMax": 0,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": [{
								"time": 0,
								"value": 0,
								"inTangent": 0,
								"outTangent": 0,
								"inWeight": .3333333432674408,
								"outWeight": .3333333432674408,
								"weightedMode": 0
							}, {
								"time": 1,
								"value": 0,
								"inTangent": 0,
								"outTangent": 0,
								"inWeight": .3333333432674408,
								"outWeight": .3333333432674408,
								"weightedMode": 0
							}]
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": [{
								"time": 0,
								"value": 0,
								"inTangent": 0,
								"outTangent": 0,
								"inWeight": .3333333432674408,
								"outWeight": .3333333432674408,
								"weightedMode": 0
							}, {
								"time": 1,
								"value": 0,
								"inTangent": 0,
								"outTangent": 0,
								"inWeight": .3333333432674408,
								"outWeight": .3333333432674408,
								"weightedMode": 0
							}]
						}
					},
					"z": {
						"mode": "TwoCurves",
						"constant": 0,
						"constantMin": 0,
						"constantMax": 0,
						"multiplier": 11.170106887817383,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": [{
								"time": .14903903007507324,
								"value": 1,
								"inTangent": 0,
								"outTangent": 0,
								"inWeight": .3333333432674408,
								"outWeight": .1836152821779251,
								"weightedMode": 0
							}, {
								"time": 1,
								"value": .4556182622909546,
								"inTangent": 0,
								"outTangent": 0,
								"inWeight": .3333333432674408,
								"outWeight": .3333333432674408,
								"weightedMode": 0
							}]
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": [{
								"time": .1586538404226303,
								"value": .7988165616989136,
								"inTangent": 0,
								"outTangent": 0,
								"inWeight": 0,
								"outWeight": .18857142329216003,
								"weightedMode": 0
							}, {
								"time": 1,
								"value": -.0650913417339325,
								"inTangent": 0,
								"outTangent": 0,
								"inWeight": .3333333432674408,
								"outWeight": .3333333432674408,
								"weightedMode": 0
							}]
						}
					}
				},
				"colorOverLifetime": {
					"enabled": true,
					"color": {
						"mode": "Gradient",
						"color": {
							"r": -0xeeb8e00000000000,
							"g": 13872854796815689e-59,
							"b": -18858356736,
							"a": 45906537691281007e-57
						},
						"colorMin": {
							"r": -0xeec2680000000000,
							"g": 13872854796815689e-59,
							"b": -0xeeb9180000000000,
							"a": 13872854796815689e-59
						},
						"colorMax": {
							"r": -0xeeb8e00000000000,
							"g": 13872854796815689e-59,
							"b": -18858356736,
							"a": 45906537691281007e-57
						},
						"gradientMin": {
							"mode": "Blend",
							"colors": [],
							"alphas": []
						},
						"gradientMax": {
							"mode": "Blend",
							"colors": [{
								"time": .1117723360657692,
								"color": {
									"r": 1,
									"g": 1,
									"b": 1,
									"a": 1
								}
							}, {
								"time": .5000076293945312,
								"color": {
									"r": .2971698045730591,
									"g": .6532865166664124,
									"b": 1,
									"a": 1
								}
							}],
							"alphas": [
								{
									"time": 0,
									"alpha": 1
								},
								{
									"time": .10882734507322311,
									"alpha": 1
								},
								{
									"time": 1,
									"alpha": 1
								}
							]
						}
					}
				},
				"textureSheetAnimation": {
					"enabled": false,
					"tilesX": 2,
					"tilesY": 1,
					"rowIndex": 0,
					"cycleCount": 1,
					"mode": "Grid",
					"timeMode": "Lifetime",
					"animation": "WholeSheet",
					"rowMode": "Random",
					"frameOverTime": {
						"mode": "TwoConstants",
						"constant": .5,
						"constantMin": 0,
						"constantMax": .5,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					},
					"startFrame": {
						"mode": "TwoConstants",
						"constant": .5,
						"constantMin": 0,
						"constantMax": .5,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					}
				},
				"customData": {
					"enabled": true,
					"mode": "Vector",
					"componentCount": 4,
					"vectors": [
						{
							"mode": "Curve",
							"constant": 0,
							"constantMin": 0,
							"constantMax": 0,
							"multiplier": 1,
							"curveMin": {
								"preWrapMode": "ClampForever",
								"postWrapMode": "ClampForever",
								"keys": []
							},
							"curveMax": {
								"preWrapMode": "ClampForever",
								"postWrapMode": "ClampForever",
								"keys": [
									{
										"time": 0,
										"value": 1,
										"inTangent": 0,
										"outTangent": 0,
										"inWeight": 0,
										"outWeight": .26666590571403503,
										"weightedMode": 0
									},
									{
										"time": .20000000298023224,
										"value": 0,
										"inTangent": 0,
										"outTangent": 2.4249367713928223,
										"inWeight": 0,
										"outWeight": .16165858507156372,
										"weightedMode": 0
									},
									{
										"time": 1,
										"value": 1,
										"inTangent": .27735635638237,
										"outTangent": .27735635638237,
										"inWeight": .1706731915473938,
										"outWeight": .3333333432674408,
										"weightedMode": 0
									}
								]
							}
						},
						{
							"mode": "Constant",
							"constant": 1,
							"constantMin": 0,
							"constantMax": 1,
							"multiplier": 1,
							"curveMin": {
								"preWrapMode": "ClampForever",
								"postWrapMode": "ClampForever",
								"keys": []
							},
							"curveMax": {
								"preWrapMode": "ClampForever",
								"postWrapMode": "ClampForever",
								"keys": []
							}
						},
						{
							"mode": "Constant",
							"constant": 1,
							"constantMin": 0,
							"constantMax": 1,
							"multiplier": 1,
							"curveMin": {
								"preWrapMode": "ClampForever",
								"postWrapMode": "ClampForever",
								"keys": []
							},
							"curveMax": {
								"preWrapMode": "ClampForever",
								"postWrapMode": "ClampForever",
								"keys": []
							}
						},
						{
							"mode": "Constant",
							"constant": 1,
							"constantMin": 0,
							"constantMax": 1,
							"multiplier": 1,
							"curveMin": {
								"preWrapMode": "ClampForever",
								"postWrapMode": "ClampForever",
								"keys": []
							},
							"curveMax": {
								"preWrapMode": "ClampForever",
								"postWrapMode": "ClampForever",
								"keys": []
							}
						}
					],
					"color": {
						"mode": "Color",
						"color": {
							"r": 1,
							"g": 1,
							"b": 1,
							"a": 1
						},
						"colorMin": {
							"r": -21517588480,
							"g": 45906537691281007e-57,
							"b": 0,
							"a": 0
						},
						"colorMax": {
							"r": 1,
							"g": 1,
							"b": 1,
							"a": 1
						},
						"gradientMin": {
							"mode": "Blend",
							"colors": [],
							"alphas": []
						},
						"gradientMax": {
							"mode": "Blend",
							"colors": [],
							"alphas": []
						}
					}
				},
				"renderer": {
					"enabled": true,
					"enableGpuInstancing": true,
					"applyActiveColorSpace": true,
					"allowRoll": true,
					"useCustomVertexStreams": true,
					"renderMode": "Mesh",
					"alignment": "Local",
					"sortMode": "None",
					"meshId": "0b0aad4ff55733c4caa34a3dc86050bf",
					"pivot": {
						"x": 0,
						"y": 0,
						"z": 0
					},
					"flip": {
						"x": 0,
						"y": 0,
						"z": 0
					},
					"minParticleSize": 0,
					"maxParticleSize": 2,
					"sortingFudge": 0,
					"sortingLayerId": 0,
					"sortingOrder": 0,
					"sortingLayerName": "Default",
					"vertexStreams": [
						"Position",
						"UV",
						"Custom1XYZW",
						"Color"
					],
					"material": {
						"id": "9c98811e9c37e0a44a74cefb3a5eefd0",
						"name": "FX_MAT_Touch_Tri3_Rebuilt",
						"assetPath": "Assets/ReverseEngineering/FXTouch/Rebuilt/Materials/FX_MAT_Touch_Tri3_Rebuilt.mat",
						"guid": "9c98811e9c37e0a44a74cefb3a5eefd0",
						"shader": "ReverseEngineering/FXTouch/TriangleDissolve",
						"shaderPath": "Assets/ReverseEngineering/FXTouch/Rebuilt/Shaders/FXTouchTriangleDissolve.shader",
						"shaderGuid": "d65fb8e144a6db542a7bdc99fd8b52dc",
						"shaderSha256": "5ccfd7a0f6624005f1d9985177f381f1d71eb271fc399cf11c21a9131fdab932",
						"blend": "ReverseEngineering/FXTouch/TriangleDissolve",
						"renderQueue": 4499,
						"color": {
							"r": 5.992156982421875,
							"g": 5.992156982421875,
							"b": 5.992156982421875,
							"a": 1
						},
						"multiply": 1,
						"rgbRgba": 0,
						"ignoreMainTextureRgb": 0,
						"customDataOffset": 0,
						"cull": 2,
						"zTest": 4,
						"zWrite": 0,
						"zOffsetFactor": 0,
						"zOffsetUnits": 0,
						"textureIds": ["Texture2D_59799BE=3fafa7cf99bfd8147aa9780956442584"],
						"textureScaleOffsets": ["Texture2D_59799BE=1,1,0,0"],
						"keywords": []
					}
				}
			},
			{
				"id": "Ring (3):ParticleSystem",
				"name": "Ring (3)",
				"path": "Ring (3)",
				"transform": {
					"position": {
						"x": 0,
						"y": 0,
						"z": 0
					},
					"rotation": {
						"x": 0,
						"y": 0,
						"z": 0
					},
					"scale": {
						"x": .3078823983669281,
						"y": .3078823983669281,
						"z": .3078823983669281
					}
				},
				"main": {
					"duration": 1,
					"simulationSpeed": 1,
					"loop": false,
					"prewarm": false,
					"playOnAwake": false,
					"useUnscaledTime": true,
					"startSize3D": false,
					"startRotation3D": false,
					"simulationSpace": "World",
					"scalingMode": "Local",
					"maxParticles": 10,
					"startDelay": {
						"mode": "Constant",
						"constant": 0,
						"constantMin": 0,
						"constantMax": 0,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					},
					"startLifetime": {
						"mode": "TwoConstants",
						"constant": .6000000238418579,
						"constantMin": .699999988079071,
						"constantMax": .6000000238418579,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					},
					"startSpeed": {
						"mode": "TwoConstants",
						"constant": .4000000059604645,
						"constantMin": .30000001192092896,
						"constantMax": .4000000059604645,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					},
					"startSize": {
						"mode": "TwoConstants",
						"constant": .20000000298023224,
						"constantMin": .10000000149011612,
						"constantMax": .20000000298023224,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					},
					"startSizeX": {
						"mode": "TwoConstants",
						"constant": .20000000298023224,
						"constantMin": .10000000149011612,
						"constantMax": .20000000298023224,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					},
					"startSizeY": {
						"mode": "TwoConstants",
						"constant": 1,
						"constantMin": 1,
						"constantMax": 1,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					},
					"startSizeZ": {
						"mode": "TwoConstants",
						"constant": 1,
						"constantMin": 1,
						"constantMax": 1,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					},
					"startRotation": {
						"mode": "Constant",
						"constant": 0,
						"constantMin": 0,
						"constantMax": 0,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					},
					"startRotationX": {
						"mode": "Constant",
						"constant": 0,
						"constantMin": 0,
						"constantMax": 0,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					},
					"startRotationY": {
						"mode": "Constant",
						"constant": 0,
						"constantMin": 0,
						"constantMax": 0,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					},
					"startRotationZ": {
						"mode": "Constant",
						"constant": 0,
						"constantMin": 0,
						"constantMax": 0,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					},
					"gravityModifier": {
						"mode": "Constant",
						"constant": 0,
						"constantMin": 0,
						"constantMax": 0,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					},
					"startColor": {
						"mode": "Color",
						"color": {
							"r": .5377358198165894,
							"g": .5377358198165894,
							"b": .5377358198165894,
							"a": 1
						},
						"colorMin": {
							"r": -0xeec2400000000000,
							"g": 13872854796815689e-59,
							"b": -0xeeb9180000000000,
							"a": 13872854796815689e-59
						},
						"colorMax": {
							"r": .5377358198165894,
							"g": .5377358198165894,
							"b": .5377358198165894,
							"a": 1
						},
						"gradientMin": {
							"mode": "Blend",
							"colors": [],
							"alphas": []
						},
						"gradientMax": {
							"mode": "Blend",
							"colors": [],
							"alphas": []
						}
					}
				},
				"emission": {
					"enabled": true,
					"rateOverTime": {
						"mode": "Constant",
						"constant": 0,
						"constantMin": 0,
						"constantMax": 0,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					},
					"rateOverDistance": {
						"mode": "Constant",
						"constant": 0,
						"constantMin": 0,
						"constantMax": 0,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					},
					"bursts": [{
						"time": 0,
						"repeatInterval": .009999999776482582,
						"probability": 1,
						"cycleCount": 1,
						"count": {
							"mode": "Constant",
							"constant": 4,
							"constantMin": 0,
							"constantMax": 4,
							"multiplier": 1,
							"curveMin": {
								"preWrapMode": "ClampForever",
								"postWrapMode": "ClampForever",
								"keys": []
							},
							"curveMax": {
								"preWrapMode": "ClampForever",
								"postWrapMode": "ClampForever",
								"keys": []
							}
						}
					}]
				},
				"shape": {
					"enabled": true,
					"alignToDirection": false,
					"shapeType": "Circle",
					"meshShapeType": "Edge",
					"meshId": "0240170439d41d043a0b29e079eb77b2",
					"position": {
						"x": 0,
						"y": 0,
						"z": 0
					},
					"rotation": {
						"x": 0,
						"y": 0,
						"z": 0
					},
					"scale": {
						"x": .30000001192092896,
						"y": .30000001192092896,
						"z": 1
					},
					"randomDirectionAmount": 1,
					"sphericalDirectionAmount": 1,
					"randomPositionAmount": 0
				},
				"sizeOverLifetime": {
					"enabled": true,
					"separateAxes": false,
					"size": {
						"mode": "Curve",
						"constant": 0,
						"constantMin": 0,
						"constantMax": 0,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": [
								{
									"time": 0,
									"value": 0,
									"inTangent": 0,
									"outTangent": 0,
									"inWeight": 0,
									"outWeight": .385443776845932,
									"weightedMode": 0
								},
								{
									"time": .15445095300674438,
									"value": 1,
									"inTangent": 0,
									"outTangent": 0,
									"inWeight": .3333333432674408,
									"outWeight": .3333333432674408,
									"weightedMode": 0
								},
								{
									"time": 1,
									"value": 0,
									"inTangent": -2.1621501445770264,
									"outTangent": -2.1621501445770264,
									"inWeight": .05935650318861008,
									"outWeight": 0,
									"weightedMode": 0
								}
							]
						}
					},
					"x": {
						"mode": "Curve",
						"constant": 0,
						"constantMin": 0,
						"constantMax": 0,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": [
								{
									"time": 0,
									"value": 0,
									"inTangent": 0,
									"outTangent": 0,
									"inWeight": 0,
									"outWeight": .385443776845932,
									"weightedMode": 0
								},
								{
									"time": .15445095300674438,
									"value": 1,
									"inTangent": 0,
									"outTangent": 0,
									"inWeight": .3333333432674408,
									"outWeight": .3333333432674408,
									"weightedMode": 0
								},
								{
									"time": 1,
									"value": 0,
									"inTangent": -2.1621501445770264,
									"outTangent": -2.1621501445770264,
									"inWeight": .05935650318861008,
									"outWeight": 0,
									"weightedMode": 0
								}
							]
						}
					},
					"y": {
						"mode": "Curve",
						"constant": 0,
						"constantMin": 0,
						"constantMax": 0,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": [{
								"time": 0,
								"value": 0,
								"inTangent": 0,
								"outTangent": 1,
								"inWeight": .3333333432674408,
								"outWeight": .3333333432674408,
								"weightedMode": 0
							}, {
								"time": 1,
								"value": 1,
								"inTangent": 1,
								"outTangent": 0,
								"inWeight": .3333333432674408,
								"outWeight": .3333333432674408,
								"weightedMode": 0
							}]
						}
					},
					"z": {
						"mode": "Curve",
						"constant": 0,
						"constantMin": 0,
						"constantMax": 0,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": [{
								"time": 0,
								"value": 0,
								"inTangent": 0,
								"outTangent": 1,
								"inWeight": .3333333432674408,
								"outWeight": .3333333432674408,
								"weightedMode": 0
							}, {
								"time": 1,
								"value": 1,
								"inTangent": 1,
								"outTangent": 0,
								"inWeight": .3333333432674408,
								"outWeight": .3333333432674408,
								"weightedMode": 0
							}]
						}
					}
				},
				"rotationOverLifetime": {
					"enabled": false,
					"separateAxes": false,
					"x": {
						"mode": "TwoConstants",
						"constant": 1.0471975803375244,
						"constantMin": .5235987901687622,
						"constantMax": 1.0471975803375244,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					},
					"y": {
						"mode": "TwoConstants",
						"constant": .5235987901687622,
						"constantMin": 1.0471975803375244,
						"constantMax": .5235987901687622,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					},
					"z": {
						"mode": "TwoConstants",
						"constant": 6.283185005187988,
						"constantMin": 2.094395160675049,
						"constantMax": 6.283185005187988,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					}
				},
				"colorOverLifetime": {
					"enabled": true,
					"color": {
						"mode": "Gradient",
						"color": {
							"r": -0xeeb8e00000000000,
							"g": 13872854796815689e-59,
							"b": -18858356736,
							"a": 45906537691281007e-57
						},
						"colorMin": {
							"r": -0xeec2680000000000,
							"g": 13872854796815689e-59,
							"b": -0xeeb9180000000000,
							"a": 13872854796815689e-59
						},
						"colorMax": {
							"r": -0xeeb8e00000000000,
							"g": 13872854796815689e-59,
							"b": -18858356736,
							"a": 45906537691281007e-57
						},
						"gradientMin": {
							"mode": "Blend",
							"colors": [],
							"alphas": []
						},
						"gradientMax": {
							"mode": "Blend",
							"colors": [
								{
									"time": .18236057460308075,
									"color": {
										"r": 1,
										"g": 1,
										"b": 1,
										"a": 1
									}
								},
								{
									"time": .2823529541492462,
									"color": {
										"r": .37264150381088257,
										"g": .7731872797012329,
										"b": 1,
										"a": 1
									}
								},
								{
									"time": .4617685079574585,
									"color": {
										"r": .37254902720451355,
										"g": .7725490927696228,
										"b": 1,
										"a": 1
									}
								},
								{
									"time": .6617684960365295,
									"color": {
										"r": .3529411852359772,
										"g": .729411780834198,
										"b": .9450981020927429,
										"a": 1
									}
								},
								{
									"time": .8264744281768799,
									"color": {
										"r": .37254902720451355,
										"g": .7725490927696228,
										"b": 1,
										"a": 1
									}
								}
							],
							"alphas": [
								{
									"time": .2882429361343384,
									"alpha": 1
								},
								{
									"time": .364705890417099,
									"alpha": 0
								},
								{
									"time": .47058823704719543,
									"alpha": 1
								},
								{
									"time": .573525607585907,
									"alpha": 0
								},
								{
									"time": .6676432490348816,
									"alpha": 1
								},
								{
									"time": .7558861970901489,
									"alpha": 0
								},
								{
									"time": .852948784828186,
									"alpha": 1
								},
								{
									"time": 1,
									"alpha": 1
								}
							]
						}
					}
				},
				"textureSheetAnimation": {
					"enabled": true,
					"tilesX": 2,
					"tilesY": 1,
					"rowIndex": 0,
					"cycleCount": 1,
					"mode": "Grid",
					"timeMode": "Lifetime",
					"animation": "WholeSheet",
					"rowMode": "Random",
					"frameOverTime": {
						"mode": "TwoConstants",
						"constant": .5,
						"constantMin": 0,
						"constantMax": .5,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					},
					"startFrame": {
						"mode": "TwoConstants",
						"constant": .5,
						"constantMin": 0,
						"constantMax": .5,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					}
				},
				"customData": {
					"enabled": false,
					"mode": "Disabled",
					"componentCount": 4,
					"vectors": [
						{
							"mode": "Constant",
							"constant": 0,
							"constantMin": 0,
							"constantMax": 0,
							"multiplier": 1,
							"curveMin": {
								"preWrapMode": "ClampForever",
								"postWrapMode": "ClampForever",
								"keys": []
							},
							"curveMax": {
								"preWrapMode": "ClampForever",
								"postWrapMode": "ClampForever",
								"keys": []
							}
						},
						{
							"mode": "Constant",
							"constant": 0,
							"constantMin": 0,
							"constantMax": 0,
							"multiplier": 1,
							"curveMin": {
								"preWrapMode": "ClampForever",
								"postWrapMode": "ClampForever",
								"keys": []
							},
							"curveMax": {
								"preWrapMode": "ClampForever",
								"postWrapMode": "ClampForever",
								"keys": []
							}
						},
						{
							"mode": "Constant",
							"constant": 0,
							"constantMin": 0,
							"constantMax": 0,
							"multiplier": 1,
							"curveMin": {
								"preWrapMode": "ClampForever",
								"postWrapMode": "ClampForever",
								"keys": []
							},
							"curveMax": {
								"preWrapMode": "ClampForever",
								"postWrapMode": "ClampForever",
								"keys": []
							}
						},
						{
							"mode": "Constant",
							"constant": 0,
							"constantMin": 0,
							"constantMax": 0,
							"multiplier": 1,
							"curveMin": {
								"preWrapMode": "ClampForever",
								"postWrapMode": "ClampForever",
								"keys": []
							},
							"curveMax": {
								"preWrapMode": "ClampForever",
								"postWrapMode": "ClampForever",
								"keys": []
							}
						}
					],
					"color": {
						"mode": "Color",
						"color": {
							"r": 1,
							"g": 1,
							"b": 1,
							"a": 1
						},
						"colorMin": {
							"r": -21517588480,
							"g": 45906537691281007e-57,
							"b": 0,
							"a": 0
						},
						"colorMax": {
							"r": 1,
							"g": 1,
							"b": 1,
							"a": 1
						},
						"gradientMin": {
							"mode": "Blend",
							"colors": [],
							"alphas": []
						},
						"gradientMax": {
							"mode": "Blend",
							"colors": [],
							"alphas": []
						}
					}
				},
				"renderer": {
					"enabled": true,
					"enableGpuInstancing": true,
					"applyActiveColorSpace": true,
					"allowRoll": true,
					"useCustomVertexStreams": false,
					"renderMode": "Billboard",
					"alignment": "Local",
					"sortMode": "None",
					"meshId": "",
					"pivot": {
						"x": 0,
						"y": 0,
						"z": 0
					},
					"flip": {
						"x": 0,
						"y": 0,
						"z": 0
					},
					"minParticleSize": 0,
					"maxParticleSize": .5,
					"sortingFudge": 0,
					"sortingLayerId": 0,
					"sortingOrder": 0,
					"sortingLayerName": "Default",
					"vertexStreams": [
						"Position",
						"Color",
						"UV"
					],
					"material": {
						"id": "b027989c415033840b9024d56a5c58c5",
						"name": "FX_MAT_Touch_Tri2_Rebuilt",
						"assetPath": "Assets/ReverseEngineering/FXTouch/Rebuilt/Materials/FX_MAT_Touch_Tri2_Rebuilt.mat",
						"guid": "b027989c415033840b9024d56a5c58c5",
						"shader": "ReverseEngineering/FXTouch/Additive",
						"shaderPath": "Assets/ReverseEngineering/FXTouch/Rebuilt/Shaders/FXTouchAdditive.shader",
						"shaderGuid": "a566f8842f1eb604b9621f3bd7b8c69d",
						"shaderSha256": "43a7cf37eafbce5e1bc5aecb55ef64102ba356996f27ae24f8606f8ae85b39d1",
						"blend": "ReverseEngineering/FXTouch/Additive",
						"renderQueue": 4550,
						"color": {
							"r": 5.992156982421875,
							"g": 5.992156982421875,
							"b": 5.992156982421875,
							"a": 1
						},
						"multiply": 1,
						"rgbRgba": 0,
						"ignoreMainTextureRgb": 0,
						"customDataOffset": 0,
						"cull": 2,
						"zTest": 4,
						"zWrite": 0,
						"zOffsetFactor": 0,
						"zOffsetUnits": 0,
						"textureIds": ["_Texture=2a8df25b3282f244c978282fb93a3dee"],
						"textureScaleOffsets": ["_Texture=1,1,0,0"],
						"keywords": []
					}
				}
			},
			{
				"id": "Ring (4):ParticleSystem",
				"name": "Ring (4)",
				"path": "Ring (4)",
				"transform": {
					"position": {
						"x": 0,
						"y": 0,
						"z": 0
					},
					"rotation": {
						"x": 0,
						"y": 0,
						"z": 0
					},
					"scale": {
						"x": .3078823983669281,
						"y": .3078823983669281,
						"z": .3078823983669281
					}
				},
				"main": {
					"duration": 1,
					"simulationSpeed": 1,
					"loop": true,
					"prewarm": false,
					"playOnAwake": false,
					"useUnscaledTime": true,
					"startSize3D": false,
					"startRotation3D": false,
					"simulationSpace": "World",
					"scalingMode": "Local",
					"maxParticles": 50,
					"startDelay": {
						"mode": "Constant",
						"constant": 0,
						"constantMin": 0,
						"constantMax": 0,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					},
					"startLifetime": {
						"mode": "TwoConstants",
						"constant": .20000000298023224,
						"constantMin": .4000000059604645,
						"constantMax": .20000000298023224,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					},
					"startSpeed": {
						"mode": "TwoConstants",
						"constant": .20000000298023224,
						"constantMin": .30000001192092896,
						"constantMax": .20000000298023224,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					},
					"startSize": {
						"mode": "TwoConstants",
						"constant": .20000000298023224,
						"constantMin": .10000000149011612,
						"constantMax": .20000000298023224,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					},
					"startSizeX": {
						"mode": "TwoConstants",
						"constant": .20000000298023224,
						"constantMin": .10000000149011612,
						"constantMax": .20000000298023224,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					},
					"startSizeY": {
						"mode": "TwoConstants",
						"constant": 1,
						"constantMin": 1,
						"constantMax": 1,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					},
					"startSizeZ": {
						"mode": "TwoConstants",
						"constant": 1,
						"constantMin": 1,
						"constantMax": 1,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					},
					"startRotation": {
						"mode": "Constant",
						"constant": 0,
						"constantMin": 0,
						"constantMax": 0,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					},
					"startRotationX": {
						"mode": "Constant",
						"constant": 0,
						"constantMin": 0,
						"constantMax": 0,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					},
					"startRotationY": {
						"mode": "Constant",
						"constant": 0,
						"constantMin": 0,
						"constantMax": 0,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					},
					"startRotationZ": {
						"mode": "Constant",
						"constant": 0,
						"constantMin": 0,
						"constantMax": 0,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					},
					"gravityModifier": {
						"mode": "Constant",
						"constant": 0,
						"constantMin": 0,
						"constantMax": 0,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					},
					"startColor": {
						"mode": "Color",
						"color": {
							"r": .5377358198165894,
							"g": .5377358198165894,
							"b": .5377358198165894,
							"a": 1
						},
						"colorMin": {
							"r": -0xeec2400000000000,
							"g": 13872854796815689e-59,
							"b": -0xeeb9180000000000,
							"a": 13872854796815689e-59
						},
						"colorMax": {
							"r": .5377358198165894,
							"g": .5377358198165894,
							"b": .5377358198165894,
							"a": 1
						},
						"gradientMin": {
							"mode": "Blend",
							"colors": [],
							"alphas": []
						},
						"gradientMax": {
							"mode": "Blend",
							"colors": [],
							"alphas": []
						}
					}
				},
				"emission": {
					"enabled": true,
					"rateOverTime": {
						"mode": "Constant",
						"constant": 0,
						"constantMin": 0,
						"constantMax": 0,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					},
					"rateOverDistance": {
						"mode": "Constant",
						"constant": 5,
						"constantMin": 0,
						"constantMax": 5,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					},
					"bursts": []
				},
				"shape": {
					"enabled": true,
					"alignToDirection": false,
					"shapeType": "Circle",
					"meshShapeType": "Edge",
					"meshId": "0240170439d41d043a0b29e079eb77b2",
					"position": {
						"x": 0,
						"y": 0,
						"z": 0
					},
					"rotation": {
						"x": 0,
						"y": 0,
						"z": 0
					},
					"scale": {
						"x": .15000000596046448,
						"y": .15000000596046448,
						"z": 1
					},
					"randomDirectionAmount": 1,
					"sphericalDirectionAmount": 1,
					"randomPositionAmount": 0
				},
				"sizeOverLifetime": {
					"enabled": true,
					"separateAxes": false,
					"size": {
						"mode": "Curve",
						"constant": 0,
						"constantMin": 0,
						"constantMax": 0,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": [
								{
									"time": 0,
									"value": 0,
									"inTangent": 0,
									"outTangent": 0,
									"inWeight": 0,
									"outWeight": .385443776845932,
									"weightedMode": 0
								},
								{
									"time": .15445095300674438,
									"value": 1,
									"inTangent": 0,
									"outTangent": 0,
									"inWeight": .3333333432674408,
									"outWeight": .3333333432674408,
									"weightedMode": 0
								},
								{
									"time": 1,
									"value": 0,
									"inTangent": -2.1621501445770264,
									"outTangent": -2.1621501445770264,
									"inWeight": .05935650318861008,
									"outWeight": 0,
									"weightedMode": 0
								}
							]
						}
					},
					"x": {
						"mode": "Curve",
						"constant": 0,
						"constantMin": 0,
						"constantMax": 0,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": [
								{
									"time": 0,
									"value": 0,
									"inTangent": 0,
									"outTangent": 0,
									"inWeight": 0,
									"outWeight": .385443776845932,
									"weightedMode": 0
								},
								{
									"time": .15445095300674438,
									"value": 1,
									"inTangent": 0,
									"outTangent": 0,
									"inWeight": .3333333432674408,
									"outWeight": .3333333432674408,
									"weightedMode": 0
								},
								{
									"time": 1,
									"value": 0,
									"inTangent": -2.1621501445770264,
									"outTangent": -2.1621501445770264,
									"inWeight": .05935650318861008,
									"outWeight": 0,
									"weightedMode": 0
								}
							]
						}
					},
					"y": {
						"mode": "Curve",
						"constant": 0,
						"constantMin": 0,
						"constantMax": 0,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": [{
								"time": 0,
								"value": 0,
								"inTangent": 0,
								"outTangent": 1,
								"inWeight": .3333333432674408,
								"outWeight": .3333333432674408,
								"weightedMode": 0
							}, {
								"time": 1,
								"value": 1,
								"inTangent": 1,
								"outTangent": 0,
								"inWeight": .3333333432674408,
								"outWeight": .3333333432674408,
								"weightedMode": 0
							}]
						}
					},
					"z": {
						"mode": "Curve",
						"constant": 0,
						"constantMin": 0,
						"constantMax": 0,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": [{
								"time": 0,
								"value": 0,
								"inTangent": 0,
								"outTangent": 1,
								"inWeight": .3333333432674408,
								"outWeight": .3333333432674408,
								"weightedMode": 0
							}, {
								"time": 1,
								"value": 1,
								"inTangent": 1,
								"outTangent": 0,
								"inWeight": .3333333432674408,
								"outWeight": .3333333432674408,
								"weightedMode": 0
							}]
						}
					}
				},
				"rotationOverLifetime": {
					"enabled": false,
					"separateAxes": false,
					"x": {
						"mode": "TwoConstants",
						"constant": 1.0471975803375244,
						"constantMin": .5235987901687622,
						"constantMax": 1.0471975803375244,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					},
					"y": {
						"mode": "TwoConstants",
						"constant": .5235987901687622,
						"constantMin": 1.0471975803375244,
						"constantMax": .5235987901687622,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					},
					"z": {
						"mode": "TwoConstants",
						"constant": 6.283185005187988,
						"constantMin": 2.094395160675049,
						"constantMax": 6.283185005187988,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					}
				},
				"colorOverLifetime": {
					"enabled": true,
					"color": {
						"mode": "Gradient",
						"color": {
							"r": -0xeeb8e00000000000,
							"g": 13872854796815689e-59,
							"b": -18858356736,
							"a": 45906537691281007e-57
						},
						"colorMin": {
							"r": -0xeec2680000000000,
							"g": 13872854796815689e-59,
							"b": -0xeeb9180000000000,
							"a": 13872854796815689e-59
						},
						"colorMax": {
							"r": -0xeeb8e00000000000,
							"g": 13872854796815689e-59,
							"b": -18858356736,
							"a": 45906537691281007e-57
						},
						"gradientMin": {
							"mode": "Blend",
							"colors": [],
							"alphas": []
						},
						"gradientMax": {
							"mode": "Blend",
							"colors": [
								{
									"time": .18236057460308075,
									"color": {
										"r": 1,
										"g": 1,
										"b": 1,
										"a": 1
									}
								},
								{
									"time": .2823529541492462,
									"color": {
										"r": .37264150381088257,
										"g": .7731872797012329,
										"b": 1,
										"a": 1
									}
								},
								{
									"time": .4617685079574585,
									"color": {
										"r": .37254902720451355,
										"g": .7725490927696228,
										"b": 1,
										"a": 1
									}
								},
								{
									"time": .6617684960365295,
									"color": {
										"r": .3529411852359772,
										"g": .729411780834198,
										"b": .9450981020927429,
										"a": 1
									}
								},
								{
									"time": .8264744281768799,
									"color": {
										"r": .37254902720451355,
										"g": .7725490927696228,
										"b": 1,
										"a": 1
									}
								}
							],
							"alphas": [
								{
									"time": .2882429361343384,
									"alpha": 1
								},
								{
									"time": .364705890417099,
									"alpha": 0
								},
								{
									"time": .47058823704719543,
									"alpha": 1
								},
								{
									"time": .573525607585907,
									"alpha": 0
								},
								{
									"time": .6676432490348816,
									"alpha": 1
								},
								{
									"time": .7558861970901489,
									"alpha": 0
								},
								{
									"time": .852948784828186,
									"alpha": 1
								},
								{
									"time": 1,
									"alpha": 1
								}
							]
						}
					}
				},
				"textureSheetAnimation": {
					"enabled": true,
					"tilesX": 2,
					"tilesY": 1,
					"rowIndex": 0,
					"cycleCount": 1,
					"mode": "Grid",
					"timeMode": "Lifetime",
					"animation": "WholeSheet",
					"rowMode": "Random",
					"frameOverTime": {
						"mode": "TwoConstants",
						"constant": .5,
						"constantMin": 0,
						"constantMax": .5,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					},
					"startFrame": {
						"mode": "TwoConstants",
						"constant": .5,
						"constantMin": 0,
						"constantMax": .5,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					}
				},
				"customData": {
					"enabled": false,
					"mode": "Disabled",
					"componentCount": 4,
					"vectors": [
						{
							"mode": "Constant",
							"constant": 0,
							"constantMin": 0,
							"constantMax": 0,
							"multiplier": 1,
							"curveMin": {
								"preWrapMode": "ClampForever",
								"postWrapMode": "ClampForever",
								"keys": []
							},
							"curveMax": {
								"preWrapMode": "ClampForever",
								"postWrapMode": "ClampForever",
								"keys": []
							}
						},
						{
							"mode": "Constant",
							"constant": 0,
							"constantMin": 0,
							"constantMax": 0,
							"multiplier": 1,
							"curveMin": {
								"preWrapMode": "ClampForever",
								"postWrapMode": "ClampForever",
								"keys": []
							},
							"curveMax": {
								"preWrapMode": "ClampForever",
								"postWrapMode": "ClampForever",
								"keys": []
							}
						},
						{
							"mode": "Constant",
							"constant": 0,
							"constantMin": 0,
							"constantMax": 0,
							"multiplier": 1,
							"curveMin": {
								"preWrapMode": "ClampForever",
								"postWrapMode": "ClampForever",
								"keys": []
							},
							"curveMax": {
								"preWrapMode": "ClampForever",
								"postWrapMode": "ClampForever",
								"keys": []
							}
						},
						{
							"mode": "Constant",
							"constant": 0,
							"constantMin": 0,
							"constantMax": 0,
							"multiplier": 1,
							"curveMin": {
								"preWrapMode": "ClampForever",
								"postWrapMode": "ClampForever",
								"keys": []
							},
							"curveMax": {
								"preWrapMode": "ClampForever",
								"postWrapMode": "ClampForever",
								"keys": []
							}
						}
					],
					"color": {
						"mode": "Color",
						"color": {
							"r": 1,
							"g": 1,
							"b": 1,
							"a": 1
						},
						"colorMin": {
							"r": -21517588480,
							"g": 45906537691281007e-57,
							"b": 0,
							"a": 0
						},
						"colorMax": {
							"r": 1,
							"g": 1,
							"b": 1,
							"a": 1
						},
						"gradientMin": {
							"mode": "Blend",
							"colors": [],
							"alphas": []
						},
						"gradientMax": {
							"mode": "Blend",
							"colors": [],
							"alphas": []
						}
					}
				},
				"renderer": {
					"enabled": true,
					"enableGpuInstancing": true,
					"applyActiveColorSpace": true,
					"allowRoll": true,
					"useCustomVertexStreams": false,
					"renderMode": "Billboard",
					"alignment": "Local",
					"sortMode": "None",
					"meshId": "",
					"pivot": {
						"x": 0,
						"y": 0,
						"z": 0
					},
					"flip": {
						"x": 0,
						"y": 0,
						"z": 0
					},
					"minParticleSize": 0,
					"maxParticleSize": .5,
					"sortingFudge": 0,
					"sortingLayerId": 0,
					"sortingOrder": 0,
					"sortingLayerName": "Default",
					"vertexStreams": [
						"Position",
						"Color",
						"UV"
					],
					"material": {
						"id": "b027989c415033840b9024d56a5c58c5",
						"name": "FX_MAT_Touch_Tri2_Rebuilt",
						"assetPath": "Assets/ReverseEngineering/FXTouch/Rebuilt/Materials/FX_MAT_Touch_Tri2_Rebuilt.mat",
						"guid": "b027989c415033840b9024d56a5c58c5",
						"shader": "ReverseEngineering/FXTouch/Additive",
						"shaderPath": "Assets/ReverseEngineering/FXTouch/Rebuilt/Shaders/FXTouchAdditive.shader",
						"shaderGuid": "a566f8842f1eb604b9621f3bd7b8c69d",
						"shaderSha256": "43a7cf37eafbce5e1bc5aecb55ef64102ba356996f27ae24f8606f8ae85b39d1",
						"blend": "ReverseEngineering/FXTouch/Additive",
						"renderQueue": 4550,
						"color": {
							"r": 5.992156982421875,
							"g": 5.992156982421875,
							"b": 5.992156982421875,
							"a": 1
						},
						"multiply": 1,
						"rgbRgba": 0,
						"ignoreMainTextureRgb": 0,
						"customDataOffset": 0,
						"cull": 2,
						"zTest": 4,
						"zWrite": 0,
						"zOffsetFactor": 0,
						"zOffsetUnits": 0,
						"textureIds": ["_Texture=2a8df25b3282f244c978282fb93a3dee"],
						"textureScaleOffsets": ["_Texture=1,1,0,0"],
						"keywords": []
					}
				}
			},
			{
				"id": "ring:ParticleSystem",
				"name": "ring",
				"path": "ring",
				"transform": {
					"position": {
						"x": 0,
						"y": 0,
						"z": 0
					},
					"rotation": {
						"x": 0,
						"y": 0,
						"z": 0
					},
					"scale": {
						"x": 1,
						"y": 1,
						"z": 1
					}
				},
				"main": {
					"duration": 1,
					"simulationSpeed": 1,
					"loop": false,
					"prewarm": false,
					"playOnAwake": false,
					"useUnscaledTime": true,
					"startSize3D": false,
					"startRotation3D": false,
					"simulationSpace": "World",
					"scalingMode": "Local",
					"maxParticles": 1,
					"startDelay": {
						"mode": "Constant",
						"constant": 0,
						"constantMin": 0,
						"constantMax": 0,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					},
					"startLifetime": {
						"mode": "Constant",
						"constant": .20000000298023224,
						"constantMin": 0,
						"constantMax": .20000000298023224,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					},
					"startSpeed": {
						"mode": "Constant",
						"constant": 0,
						"constantMin": 0,
						"constantMax": 0,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					},
					"startSize": {
						"mode": "Constant",
						"constant": .11999999731779099,
						"constantMin": 0,
						"constantMax": .11999999731779099,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					},
					"startSizeX": {
						"mode": "Constant",
						"constant": .11999999731779099,
						"constantMin": 0,
						"constantMax": .11999999731779099,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					},
					"startSizeY": {
						"mode": "Constant",
						"constant": 1,
						"constantMin": 0,
						"constantMax": 1,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					},
					"startSizeZ": {
						"mode": "Constant",
						"constant": 1,
						"constantMin": 0,
						"constantMax": 1,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					},
					"startRotation": {
						"mode": "TwoConstants",
						"constant": 6.283185005187988,
						"constantMin": 0,
						"constantMax": 6.283185005187988,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					},
					"startRotationX": {
						"mode": "TwoConstants",
						"constant": 3.1415927410125732,
						"constantMin": 0,
						"constantMax": 3.1415927410125732,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					},
					"startRotationY": {
						"mode": "TwoConstants",
						"constant": 3.1415927410125732,
						"constantMin": 0,
						"constantMax": 3.1415927410125732,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					},
					"startRotationZ": {
						"mode": "TwoConstants",
						"constant": 6.283185005187988,
						"constantMin": 0,
						"constantMax": 6.283185005187988,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					},
					"gravityModifier": {
						"mode": "Constant",
						"constant": 0,
						"constantMin": 0,
						"constantMax": 0,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					},
					"startColor": {
						"mode": "Color",
						"color": {
							"r": 1,
							"g": 1,
							"b": 1,
							"a": 1
						},
						"colorMin": {
							"r": -0xeec2400000000000,
							"g": 13872854796815689e-59,
							"b": -0xeeb9180000000000,
							"a": 13872854796815689e-59
						},
						"colorMax": {
							"r": 1,
							"g": 1,
							"b": 1,
							"a": 1
						},
						"gradientMin": {
							"mode": "Blend",
							"colors": [],
							"alphas": []
						},
						"gradientMax": {
							"mode": "Blend",
							"colors": [],
							"alphas": []
						}
					}
				},
				"emission": {
					"enabled": true,
					"rateOverTime": {
						"mode": "Constant",
						"constant": 0,
						"constantMin": 0,
						"constantMax": 0,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					},
					"rateOverDistance": {
						"mode": "Constant",
						"constant": 0,
						"constantMin": 0,
						"constantMax": 0,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					},
					"bursts": [{
						"time": 0,
						"repeatInterval": .009999999776482582,
						"probability": 1,
						"cycleCount": 1,
						"count": {
							"mode": "Constant",
							"constant": 1,
							"constantMin": 0,
							"constantMax": 1,
							"multiplier": 1,
							"curveMin": {
								"preWrapMode": "ClampForever",
								"postWrapMode": "ClampForever",
								"keys": []
							},
							"curveMax": {
								"preWrapMode": "ClampForever",
								"postWrapMode": "ClampForever",
								"keys": []
							}
						}
					}]
				},
				"shape": {
					"enabled": false,
					"alignToDirection": false,
					"shapeType": "Rectangle",
					"meshShapeType": "Vertex",
					"meshId": "",
					"position": {
						"x": 0,
						"y": 0,
						"z": 0
					},
					"rotation": {
						"x": 0,
						"y": 0,
						"z": 0
					},
					"scale": {
						"x": .009999999776482582,
						"y": .009999999776482582,
						"z": 1
					},
					"randomDirectionAmount": 0,
					"sphericalDirectionAmount": 1,
					"randomPositionAmount": 0
				},
				"sizeOverLifetime": {
					"enabled": true,
					"separateAxes": false,
					"size": {
						"mode": "Curve",
						"constant": 0,
						"constantMin": 0,
						"constantMax": 0,
						"multiplier": 2,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": [
								{
									"time": 0,
									"value": .32583582401275635,
									"inTangent": 2.4004733562469482,
									"outTangent": 2.4004733562469482,
									"inWeight": .3333333432674408,
									"outWeight": .5375337600708008,
									"weightedMode": 0
								},
								{
									"time": .21392822265625,
									"value": .7159773111343384,
									"inTangent": .9115744829177856,
									"outTangent": .9115744829177856,
									"inWeight": 0,
									"outWeight": .16515257954597473,
									"weightedMode": 0
								},
								{
									"time": 1,
									"value": 1,
									"inTangent": 0,
									"outTangent": 0,
									"inWeight": .3333333432674408,
									"outWeight": .3333333432674408,
									"weightedMode": 0
								}
							]
						}
					},
					"x": {
						"mode": "Curve",
						"constant": 0,
						"constantMin": 0,
						"constantMax": 0,
						"multiplier": 2,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": [
								{
									"time": 0,
									"value": .32583582401275635,
									"inTangent": 2.4004733562469482,
									"outTangent": 2.4004733562469482,
									"inWeight": .3333333432674408,
									"outWeight": .5375337600708008,
									"weightedMode": 0
								},
								{
									"time": .21392822265625,
									"value": .7159773111343384,
									"inTangent": .9115744829177856,
									"outTangent": .9115744829177856,
									"inWeight": 0,
									"outWeight": .16515257954597473,
									"weightedMode": 0
								},
								{
									"time": 1,
									"value": 1,
									"inTangent": 0,
									"outTangent": 0,
									"inWeight": .3333333432674408,
									"outWeight": .3333333432674408,
									"weightedMode": 0
								}
							]
						}
					},
					"y": {
						"mode": "Curve",
						"constant": 0,
						"constantMin": 0,
						"constantMax": 0,
						"multiplier": 2.34818172454834,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": [{
								"time": 0,
								"value": 0,
								"inTangent": 13.952264785766602,
								"outTangent": 13.952264785766602,
								"inWeight": 0,
								"outWeight": .39992058277130127,
								"weightedMode": 0
							}, {
								"time": .07908168435096741,
								"value": .9972414374351501,
								"inTangent": 0,
								"outTangent": 0,
								"inWeight": .3333333432674408,
								"outWeight": .1394767165184021,
								"weightedMode": 0
							}]
						}
					},
					"z": {
						"mode": "Curve",
						"constant": 0,
						"constantMin": 0,
						"constantMax": 0,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": [{
								"time": 0,
								"value": 0,
								"inTangent": 0,
								"outTangent": 1,
								"inWeight": .3333333432674408,
								"outWeight": .3333333432674408,
								"weightedMode": 0
							}, {
								"time": 1,
								"value": 1,
								"inTangent": 1,
								"outTangent": 0,
								"inWeight": .3333333432674408,
								"outWeight": .3333333432674408,
								"weightedMode": 0
							}]
						}
					}
				},
				"rotationOverLifetime": {
					"enabled": false,
					"separateAxes": false,
					"x": {
						"mode": "TwoCurves",
						"constant": 0,
						"constantMin": 0,
						"constantMax": 0,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": [{
								"time": 0,
								"value": 0,
								"inTangent": 0,
								"outTangent": 0,
								"inWeight": .3333333432674408,
								"outWeight": .3333333432674408,
								"weightedMode": 0
							}, {
								"time": 1,
								"value": 0,
								"inTangent": 0,
								"outTangent": 0,
								"inWeight": .3333333432674408,
								"outWeight": .3333333432674408,
								"weightedMode": 0
							}]
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": [{
								"time": 0,
								"value": 0,
								"inTangent": 0,
								"outTangent": 0,
								"inWeight": .3333333432674408,
								"outWeight": .3333333432674408,
								"weightedMode": 0
							}, {
								"time": 1,
								"value": 0,
								"inTangent": 0,
								"outTangent": 0,
								"inWeight": .3333333432674408,
								"outWeight": .3333333432674408,
								"weightedMode": 0
							}]
						}
					},
					"y": {
						"mode": "TwoCurves",
						"constant": 0,
						"constantMin": 0,
						"constantMax": 0,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": [{
								"time": 0,
								"value": 0,
								"inTangent": 0,
								"outTangent": 0,
								"inWeight": .3333333432674408,
								"outWeight": .3333333432674408,
								"weightedMode": 0
							}, {
								"time": 1,
								"value": 0,
								"inTangent": 0,
								"outTangent": 0,
								"inWeight": .3333333432674408,
								"outWeight": .3333333432674408,
								"weightedMode": 0
							}]
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": [{
								"time": 0,
								"value": 0,
								"inTangent": 0,
								"outTangent": 0,
								"inWeight": .3333333432674408,
								"outWeight": .3333333432674408,
								"weightedMode": 0
							}, {
								"time": 1,
								"value": 0,
								"inTangent": 0,
								"outTangent": 0,
								"inWeight": .3333333432674408,
								"outWeight": .3333333432674408,
								"weightedMode": 0
							}]
						}
					},
					"z": {
						"mode": "TwoCurves",
						"constant": 0,
						"constantMin": 0,
						"constantMax": 0,
						"multiplier": 11.170106887817383,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": [{
								"time": .14903903007507324,
								"value": 1,
								"inTangent": 0,
								"outTangent": 0,
								"inWeight": .3333333432674408,
								"outWeight": .1836152821779251,
								"weightedMode": 0
							}, {
								"time": 1,
								"value": .5029586553573608,
								"inTangent": 0,
								"outTangent": 0,
								"inWeight": .3333333432674408,
								"outWeight": .3333333432674408,
								"weightedMode": 0
							}]
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": [{
								"time": .1586538404226303,
								"value": .7988165616989136,
								"inTangent": 0,
								"outTangent": 0,
								"inWeight": 0,
								"outWeight": .18857142329216003,
								"weightedMode": 0
							}, {
								"time": 1,
								"value": -.0650913417339325,
								"inTangent": 0,
								"outTangent": 0,
								"inWeight": .3333333432674408,
								"outWeight": .3333333432674408,
								"weightedMode": 0
							}]
						}
					}
				},
				"colorOverLifetime": {
					"enabled": true,
					"color": {
						"mode": "Gradient",
						"color": {
							"r": -0xeeb8e00000000000,
							"g": 13872854796815689e-59,
							"b": -18858356736,
							"a": 45906537691281007e-57
						},
						"colorMin": {
							"r": -0xeec2680000000000,
							"g": 13872854796815689e-59,
							"b": -0xeeb9180000000000,
							"a": 13872854796815689e-59
						},
						"colorMax": {
							"r": -0xeeb8e00000000000,
							"g": 13872854796815689e-59,
							"b": -18858356736,
							"a": 45906537691281007e-57
						},
						"gradientMin": {
							"mode": "Blend",
							"colors": [],
							"alphas": []
						},
						"gradientMax": {
							"mode": "Blend",
							"colors": [{
								"time": 0,
								"color": {
									"r": 1,
									"g": 1,
									"b": 1,
									"a": 1
								}
							}, {
								"time": .12059205025434494,
								"color": {
									"r": .24056601524353027,
									"g": .39061814546585083,
									"b": 1,
									"a": 1
								}
							}],
							"alphas": [
								{
									"time": 0,
									"alpha": 1
								},
								{
									"time": .10882734507322311,
									"alpha": 1
								},
								{
									"time": 1,
									"alpha": 0
								}
							]
						}
					}
				},
				"textureSheetAnimation": {
					"enabled": false,
					"tilesX": 2,
					"tilesY": 1,
					"rowIndex": 0,
					"cycleCount": 1,
					"mode": "Grid",
					"timeMode": "Lifetime",
					"animation": "WholeSheet",
					"rowMode": "Random",
					"frameOverTime": {
						"mode": "TwoConstants",
						"constant": .5,
						"constantMin": 0,
						"constantMax": .5,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					},
					"startFrame": {
						"mode": "TwoConstants",
						"constant": .5,
						"constantMin": 0,
						"constantMax": .5,
						"multiplier": 1,
						"curveMin": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						},
						"curveMax": {
							"preWrapMode": "ClampForever",
							"postWrapMode": "ClampForever",
							"keys": []
						}
					}
				},
				"customData": {
					"enabled": false,
					"mode": "Vector",
					"componentCount": 4,
					"vectors": [
						{
							"mode": "Curve",
							"constant": 0,
							"constantMin": 0,
							"constantMax": 0,
							"multiplier": 1,
							"curveMin": {
								"preWrapMode": "ClampForever",
								"postWrapMode": "ClampForever",
								"keys": []
							},
							"curveMax": {
								"preWrapMode": "ClampForever",
								"postWrapMode": "ClampForever",
								"keys": [
									{
										"time": 0,
										"value": 1,
										"inTangent": 0,
										"outTangent": 0,
										"inWeight": 0,
										"outWeight": .26666590571403503,
										"weightedMode": 0
									},
									{
										"time": .20000000298023224,
										"value": 0,
										"inTangent": 0,
										"outTangent": 0,
										"inWeight": 0,
										"outWeight": .12740382552146912,
										"weightedMode": 0
									},
									{
										"time": 1,
										"value": 1,
										"inTangent": .27735635638237,
										"outTangent": .27735635638237,
										"inWeight": .1706731915473938,
										"outWeight": .3333333432674408,
										"weightedMode": 0
									}
								]
							}
						},
						{
							"mode": "Constant",
							"constant": 1,
							"constantMin": 0,
							"constantMax": 1,
							"multiplier": 1,
							"curveMin": {
								"preWrapMode": "ClampForever",
								"postWrapMode": "ClampForever",
								"keys": []
							},
							"curveMax": {
								"preWrapMode": "ClampForever",
								"postWrapMode": "ClampForever",
								"keys": []
							}
						},
						{
							"mode": "Constant",
							"constant": 1,
							"constantMin": 0,
							"constantMax": 1,
							"multiplier": 1,
							"curveMin": {
								"preWrapMode": "ClampForever",
								"postWrapMode": "ClampForever",
								"keys": []
							},
							"curveMax": {
								"preWrapMode": "ClampForever",
								"postWrapMode": "ClampForever",
								"keys": []
							}
						},
						{
							"mode": "Constant",
							"constant": 1,
							"constantMin": 0,
							"constantMax": 1,
							"multiplier": 1,
							"curveMin": {
								"preWrapMode": "ClampForever",
								"postWrapMode": "ClampForever",
								"keys": []
							},
							"curveMax": {
								"preWrapMode": "ClampForever",
								"postWrapMode": "ClampForever",
								"keys": []
							}
						}
					],
					"color": {
						"mode": "Color",
						"color": {
							"r": 1,
							"g": 1,
							"b": 1,
							"a": 1
						},
						"colorMin": {
							"r": -21517588480,
							"g": 45906537691281007e-57,
							"b": 0,
							"a": 0
						},
						"colorMax": {
							"r": 1,
							"g": 1,
							"b": 1,
							"a": 1
						},
						"gradientMin": {
							"mode": "Blend",
							"colors": [],
							"alphas": []
						},
						"gradientMax": {
							"mode": "Blend",
							"colors": [],
							"alphas": []
						}
					}
				},
				"renderer": {
					"enabled": true,
					"enableGpuInstancing": true,
					"applyActiveColorSpace": true,
					"allowRoll": true,
					"useCustomVertexStreams": true,
					"renderMode": "Billboard",
					"alignment": "Local",
					"sortMode": "None",
					"meshId": "0b0aad4ff55733c4caa34a3dc86050bf",
					"pivot": {
						"x": 0,
						"y": 0,
						"z": 0
					},
					"flip": {
						"x": 0,
						"y": 0,
						"z": 0
					},
					"minParticleSize": 0,
					"maxParticleSize": 2,
					"sortingFudge": 0,
					"sortingLayerId": 0,
					"sortingOrder": 0,
					"sortingLayerName": "Default",
					"vertexStreams": [
						"Position",
						"Color",
						"UV"
					],
					"material": {
						"id": "5345d2ce9bc58bb4793ae21d8f7ce144",
						"name": "FX_MAT_Touch_Cross2_Rebuilt",
						"assetPath": "Assets/ReverseEngineering/FXTouch/Rebuilt/Materials/FX_MAT_Touch_Cross2_Rebuilt.mat",
						"guid": "5345d2ce9bc58bb4793ae21d8f7ce144",
						"shader": "ReverseEngineering/FXTouch/AlphaBlendAdd",
						"shaderPath": "Assets/ReverseEngineering/FXTouch/Rebuilt/Shaders/FXTouchAlphaBlendAdd.shader",
						"shaderGuid": "154cfd2c2e113774692a9781b510c880",
						"shaderSha256": "a56a63fe8b47ac2c016ad02d86d4bda134dc9999bdada7bce9fea7513a65da96",
						"blend": "ReverseEngineering/FXTouch/AlphaBlendAdd",
						"renderQueue": 4499,
						"color": {
							"r": 2,
							"g": 2,
							"b": 2,
							"a": 1
						},
						"multiply": 1,
						"rgbRgba": 0,
						"ignoreMainTextureRgb": 0,
						"customDataOffset": 0,
						"cull": 2,
						"zTest": 4,
						"zWrite": 0,
						"zOffsetFactor": 0,
						"zOffsetUnits": 0,
						"textureIds": ["_Texture=5530e324b4f43c34bb3cd5a4a1785e5b"],
						"textureScaleOffsets": ["_Texture=1,1,0,0"],
						"keywords": []
					}
				}
			}
		],
		trail: {
			"id": "Trail:TrailRenderer",
			"name": "Trail",
			"path": "Trail",
			"alignment": "Local",
			"textureMode": "Stretch",
			"transform": {
				"position": {
					"x": 0,
					"y": 0,
					"z": 0
				},
				"rotation": {
					"x": 0,
					"y": 0,
					"z": 0
				},
				"scale": {
					"x": 1,
					"y": 1,
					"z": 1
				}
			},
			"time": .30000001192092896,
			"widthMultiplier": .004999999888241291,
			"minVertexDistance": .009999999776482582,
			"numCornerVertices": 4,
			"numCapVertices": 1,
			"emitting": true,
			"generateLightingData": false,
			"widthCurve": {
				"preWrapMode": "ClampForever",
				"postWrapMode": "ClampForever",
				"keys": [{
					"time": 0,
					"value": 1,
					"inTangent": 0,
					"outTangent": 0,
					"inWeight": .3333333432674408,
					"outWeight": .3333333432674408,
					"weightedMode": 0
				}]
			},
			"colorGradient": {
				"mode": "Blend",
				"colors": [
					{
						"time": .02058442123234272,
						"color": {
							"r": 0,
							"g": .3905813694000244,
							"b": 1,
							"a": 1
						}
					},
					{
						"time": .42058441042900085,
						"color": {
							"r": 0,
							"g": .09486991167068481,
							"b": .2823529541492462,
							"a": 1
						}
					},
					{
						"time": 1,
						"color": {
							"r": 0,
							"g": 0,
							"b": 0,
							"a": 1
						}
					}
				],
				"alphas": [{
					"time": 0,
					"alpha": 1
				}, {
					"time": 1,
					"alpha": 1
				}]
			},
			"material": {
				"id": "2552f33a8c6957a478a997f0376966cf",
				"name": "FX_MAT_TouchFXTrail_Rebuilt",
				"assetPath": "Assets/ReverseEngineering/FXTouch/Rebuilt/Materials/FX_MAT_TouchFXTrail_Rebuilt.mat",
				"guid": "2552f33a8c6957a478a997f0376966cf",
				"shader": "ReverseEngineering/FXTouch/Additive",
				"shaderPath": "Assets/ReverseEngineering/FXTouch/Rebuilt/Shaders/FXTouchAdditive.shader",
				"shaderGuid": "a566f8842f1eb604b9621f3bd7b8c69d",
				"shaderSha256": "43a7cf37eafbce5e1bc5aecb55ef64102ba356996f27ae24f8606f8ae85b39d1",
				"blend": "ReverseEngineering/FXTouch/Additive",
				"renderQueue": 4499,
				"color": {
					"r": 23.9686279296875,
					"g": 23.9686279296875,
					"b": 23.9686279296875,
					"a": 1
				},
				"multiply": 1,
				"rgbRgba": 0,
				"ignoreMainTextureRgb": 0,
				"customDataOffset": 0,
				"cull": 2,
				"zTest": 4,
				"zWrite": 0,
				"zOffsetFactor": 0,
				"zOffsetUnits": 0,
				"textureIds": ["_Texture=158243d61dc7a314ca57e3dcbf5663c9"],
				"textureScaleOffsets": ["_Texture=1,1,0,0"],
				"keywords": []
			},
			"sortingLayerId": 0,
			"sortingOrder": 0,
			"sortingLayerName": "Default"
		},
		meshes: [{
			"id": "0240170439d41d043a0b29e079eb77b2",
			"name": "FX_MESH_Triangle",
			"assetPath": "Assets/ReverseEngineering/FXTouch/Source/Mesh/FX_MESH_Triangle.asset",
			"guid": "0240170439d41d043a0b29e079eb77b2",
			"boundsCenter": {
				"x": -.02351897954940796,
				"y": 0,
				"z": -4.999999987376214e-7
			},
			"boundsSize": {
				"x": .2450939118862152,
				"y": .2697972059249878,
				"z": 0
			},
			"positions": [
				.09902797639369965,
				.1348986029624939,
				-4.999999987376214e-7,
				-.14606593549251556,
				-8146033760730864e-29,
				-4.999999987376214e-7,
				.09902797639369965,
				-.1348986029624939,
				-4.999999987376214e-7
			],
			"uv": [
				0,
				1,
				1,
				.5,
				0,
				0
			],
			"normals": [
				0,
				0,
				1,
				0,
				0,
				1,
				0,
				0,
				1
			],
			"tangents": [
				-1,
				0,
				0,
				-1,
				-1,
				0,
				0,
				-1,
				-1,
				0,
				0,
				-1
			],
			"indices": [
				0,
				1,
				2
			]
		}, {
			"id": "0b0aad4ff55733c4caa34a3dc86050bf",
			"name": "Cylinder002",
			"assetPath": "Assets/ReverseEngineering/FXTouch/Source/Mesh/Cylinder002.asset",
			"guid": "0b0aad4ff55733c4caa34a3dc86050bf",
			"boundsCenter": {
				"x": 0,
				"y": 5.960464477539063e-8,
				"z": 0
			},
			"boundsSize": {
				"x": 2.1273367404937744,
				"y": 2.1273369789123535,
				"z": 0
			},
			"positions": [
				-.19509023427963257,
				.9807852506637573,
				0,
				-.10425762832164764,
				1.0585466623306274,
				0,
				-.09801701456308365,
				.9951846599578857,
				0,
				-.20751136541366577,
				1.043230414390564,
				0,
				-.2902846336364746,
				.9569403529167175,
				0,
				-.3087666630744934,
				1.0178674459457397,
				0,
				-.3826833963394165,
				.9238794445991516,
				0,
				-.4070482850074768,
				.9827015399932861,
				0,
				-.4713967740535736,
				.8819212317466736,
				0,
				-.5014099478721619,
				.9380717873573303,
				0,
				-.5555703043937683,
				.8314695358276367,
				0,
				-.5909426212310791,
				.8844079971313477,
				0,
				-.6343933343887329,
				.7730103731155396,
				0,
				-.674784243106842,
				.8222268223762512,
				0,
				-.7071068286895752,
				.7071067690849304,
				0,
				-.7521272897720337,
				.7521272301673889,
				0,
				-.7730104923248291,
				.6343932747840881,
				0,
				-.8222268223762512,
				.6747841238975525,
				0,
				-.8314695358276367,
				.5555702447891235,
				0,
				-.8844079375267029,
				.5909425616264343,
				0,
				-.8819212317466736,
				.4713967442512512,
				0,
				-.9380717873573303,
				.5014098882675171,
				0,
				-.9238794445991516,
				.3826834261417389,
				0,
				-.9827014803886414,
				.40704837441444397,
				0,
				-.9569403529167175,
				.290284663438797,
				0,
				-1.0178673267364502,
				.3087666928768158,
				0,
				-.9807851910591125,
				.19509032368659973,
				0,
				-1.0432302951812744,
				.20751148462295532,
				0,
				-.9951846599578857,
				.0980171337723732,
				0,
				-1.058546543121338,
				.10425776988267899,
				0,
				-1,
				0,
				0,
				-1.0636683702468872,
				3.7097631633287165e-8,
				0,
				-.9951843023300171,
				-.09802056849002838,
				0,
				-1.0585461854934692,
				-.1042613610625267,
				0,
				-.9807846546173096,
				-.19509349763393402,
				0,
				-1.0432296991348267,
				-.20751476287841797,
				0,
				-.9569394588470459,
				-.290287584066391,
				0,
				-1.0178662538528442,
				-.30876970291137695,
				0,
				-.9238783717155457,
				-.382686048746109,
				0,
				-.9827003479003906,
				-.4070510268211365,
				0,
				-.8819199800491333,
				-.47139906883239746,
				0,
				-.9380704760551453,
				-.5014122724533081,
				0,
				-.8314681649208069,
				-.5555722713470459,
				0,
				-.8844063878059387,
				-.5909446477890015,
				0,
				-.7730090022087097,
				-.6343950033187866,
				0,
				-.8222253322601318,
				-.674785852432251,
				0,
				-.7071053385734558,
				-.707108199596405,
				0,
				-.75212562084198,
				-.7521286606788635,
				0,
				-.6343918442726135,
				-.7730116248130798,
				0,
				-.6747826337814331,
				-.8222280144691467,
				0,
				-.5555688738822937,
				-.8314705491065979,
				0,
				-.5909411311149597,
				-.8844089508056641,
				0,
				-.47139543294906616,
				-.8819218873977661,
				0,
				-.5014085173606873,
				-.9380723834037781,
				0,
				-.38268226385116577,
				-.9238799810409546,
				0,
				-.4070471227169037,
				-.9827019572257996,
				0,
				-.2902836501598358,
				-.9569405913352966,
				0,
				-.30876556038856506,
				-1.0178674459457397,
				0,
				-.19508947432041168,
				-.9807854294776917,
				0,
				-.20751053094863892,
				-1.0432305335998535,
				0,
				-.09801647812128067,
				-.9951847791671753,
				0,
				-.10425705462694168,
				-1.058546543121338,
				0,
				4.649122899991198e-7,
				-1,
				0,
				4.800411375072144e-7,
				-1.0636683702468872,
				0,
				.09801740199327469,
				-.9951846599578857,
				0,
				.10425800085067749,
				-1.058546543121338,
				0,
				.1950903832912445,
				-.9807851910591125,
				0,
				.20751148462295532,
				-1.0432301759719849,
				0,
				.29028454422950745,
				-.9569403529167175,
				0,
				.3087664842605591,
				-1.0178672075271606,
				0,
				.382683128118515,
				-.9238796830177307,
				0,
				.40704795718193054,
				-.9827015995979309,
				0,
				.47139623761177063,
				-.8819215297698975,
				0,
				.5014092922210693,
				-.9380720257759094,
				0,
				.5555696487426758,
				-.8314700126647949,
				0,
				.590941846370697,
				-.8844082951545715,
				0,
				.6343925595283508,
				-.7730110287666321,
				0,
				.6747832894325256,
				-.8222272992134094,
				0,
				.7071059942245483,
				-.7071076035499573,
				0,
				.7521263957023621,
				-.7521279454231262,
				0,
				.7730097770690918,
				-.634394109249115,
				0,
				.8222261071205139,
				-.6747848987579346,
				0,
				.8314689993858337,
				-.5555710196495056,
				0,
				.8844074010848999,
				-.5909433364868164,
				0,
				.8819207549095154,
				-.4713975787162781,
				0,
				.9380712509155273,
				-.501410722732544,
				0,
				.9238791465759277,
				-.3826843202114105,
				0,
				.9827010631561279,
				-.40704917907714844,
				0,
				.9569400548934937,
				-.29028555750846863,
				0,
				1.0178669691085815,
				-.30876752734184265,
				0,
				.9807851314544678,
				-.19509118795394897,
				0,
				1.0432301759719849,
				-.2075122743844986,
				0,
				.995184600353241,
				-.09801797568798065,
				0,
				1.0585464239120483,
				-.10425858944654465,
				0,
				1,
				-8.026785280890181e-7,
				0,
				1.0636683702468872,
				-8.166862244252115e-7,
				0,
				.9951847791671753,
				.09801637381315231,
				0,
				1.0585466623306274,
				.10425695776939392,
				0,
				.9807854294776917,
				.19508960843086243,
				0,
				1.0432305335998535,
				.20751070976257324,
				0,
				.9569405317306519,
				.29028403759002686,
				0,
				1.0178674459457397,
				.3087660074234009,
				0,
				.9238797426223755,
				.38268283009529114,
				0,
				.9827017784118652,
				.40704771876335144,
				0,
				.8819215297698975,
				.47139620780944824,
				0,
				.9380720853805542,
				.5014093518257141,
				0,
				.8314699530601501,
				.5555697679519653,
				0,
				.8844082951545715,
				.5909420847892761,
				0,
				.773010790348053,
				.6343928575515747,
				0,
				.8222271800041199,
				.6747837066650391,
				0,
				.7071071267127991,
				.7071064710617065,
				0,
				.7521275877952576,
				.752126932144165,
				0,
				.634393572807312,
				.7730101346969604,
				0,
				.6747845411300659,
				.8222266435623169,
				0,
				.5555705428123474,
				.8314694166183472,
				0,
				.5909428000450134,
				.8844077587127686,
				0,
				.4713970422744751,
				.8819210529327393,
				0,
				.5014101266860962,
				.9380717277526855,
				0,
				.3826836943626404,
				.9238793849945068,
				0,
				.4070485234260559,
				.9827014803886414,
				0,
				.2902849614620209,
				.956940233707428,
				0,
				.3087669312953949,
				1.0178672075271606,
				0,
				.19509056210517883,
				.9807851910591125,
				0,
				.20751163363456726,
				1.0432302951812744,
				0,
				.09801733493804932,
				.9951846599578857,
				0,
				.10425793379545212,
				1.0585466623306274,
				0,
				1.6292067073209182e-7,
				1,
				0,
				1.5882214654538984e-7,
				1.0636684894561768,
				0,
				-.09801701456308365,
				.9951846599578857,
				0,
				-.10425762832164764,
				1.0585466623306274,
				0
			],
			"uv": [
				.9838906526565552,
				.0005000000237487257,
				.999500036239624,
				.999500036239624,
				.999500036239624,
				.0005000000237487257,
				.9838906526565552,
				.999500036239624,
				.9682812690734863,
				.0005000000237487257,
				.9682812690734863,
				.999500036239624,
				.9526718854904175,
				.0005000000237487257,
				.9526718854904175,
				.999500036239624,
				.9370625615119934,
				.0005000000237487257,
				.9370625615119934,
				.999500036239624,
				.9214531779289246,
				.0005000000237487257,
				.9214531779289246,
				.999500036239624,
				.9058437943458557,
				.0005000000237487257,
				.9058437943458557,
				.999500036239624,
				.8902344107627869,
				.0005000000237487257,
				.8902344107627869,
				.999500036239624,
				.874625027179718,
				.0005000000237487257,
				.874625027179718,
				.999500036239624,
				.8590156435966492,
				.0005000000237487257,
				.8590156435966492,
				.999500036239624,
				.8434062600135803,
				.0005000000237487257,
				.8434062600135803,
				.999500036239624,
				.8277969360351562,
				.0005000000237487257,
				.8277969360351562,
				.999500036239624,
				.8121875524520874,
				.0005000000237487257,
				.8121875524520874,
				.999500036239624,
				.7965781688690186,
				.0005000000237487257,
				.7965781688690186,
				.999500036239624,
				.7809687852859497,
				.0005000000237487257,
				.7809687852859497,
				.999500036239624,
				.7653594017028809,
				.0005000000237487257,
				.7653594017028809,
				.999500036239624,
				.7497494220733643,
				.0005000000237487257,
				.7497494220733643,
				.999500036239624,
				.734140157699585,
				.0005000000237487257,
				.734140157699585,
				.999500036239624,
				.7185308337211609,
				.0005000000237487257,
				.7185308337211609,
				.999500036239624,
				.702921450138092,
				.0005000000237487257,
				.702921450138092,
				.999500036239624,
				.687312126159668,
				.0005000000237487257,
				.687312126159668,
				.999500036239624,
				.6717027425765991,
				.0005000000237487257,
				.6717027425765991,
				.999500036239624,
				.656093418598175,
				.0005000000237487257,
				.656093418598175,
				.999500036239624,
				.640484094619751,
				.0005000000237487257,
				.640484094619751,
				.999500036239624,
				.6248747110366821,
				.0005000000237487257,
				.6248747110366821,
				.999500036239624,
				.6092654466629028,
				.0005000000237487257,
				.6092654466629028,
				.999500036239624,
				.593656063079834,
				.0005000000237487257,
				.593656063079834,
				.999500036239624,
				.5780467391014099,
				.0005000000237487257,
				.5780467391014099,
				.999500036239624,
				.5624373555183411,
				.0005000000237487257,
				.5624373555183411,
				.999500036239624,
				.546828031539917,
				.0005000000237487257,
				.546828031539917,
				.999500036239624,
				.5312186479568481,
				.0005000000237487257,
				.5312186479568481,
				.999500036239624,
				.5156093239784241,
				.0005000000237487257,
				.5156093239784241,
				.999500036239624,
				.4999999701976776,
				.0005000000237487257,
				.4999999701976776,
				.999500036239624,
				.48439061641693115,
				.0005000000237487257,
				.48439061641693115,
				.999500036239624,
				.4687812924385071,
				.0005000000237487257,
				.4687812924385071,
				.999500036239624,
				.4531719386577606,
				.0005000000237487257,
				.4531719386577606,
				.999500036239624,
				.43756258487701416,
				.0005000000237487257,
				.43756258487701416,
				.999500036239624,
				.4219532310962677,
				.0005000000237487257,
				.4219532310962677,
				.999500036239624,
				.40634390711784363,
				.0005000000237487257,
				.40634390711784363,
				.999500036239624,
				.39073458313941956,
				.0005000000237487257,
				.39073458313941956,
				.999500036239624,
				.3751251697540283,
				.0005000000237487257,
				.3751251697540283,
				.999500036239624,
				.35951581597328186,
				.0005000000237487257,
				.35951581597328186,
				.999500036239624,
				.343906432390213,
				.0005000000237487257,
				.343906432390213,
				.999500036239624,
				.32829704880714417,
				.0005000000237487257,
				.32829704880714417,
				.999500036239624,
				.31268763542175293,
				.0005000000237487257,
				.31268763542175293,
				.999500036239624,
				.29707828164100647,
				.0005000000237487257,
				.29707828164100647,
				.999500036239624,
				.28146892786026,
				.0005000000237487257,
				.28146892786026,
				.999500036239624,
				.2658594846725464,
				.0005000000237487257,
				.2658594846725464,
				.999500036239624,
				.2502501308917999,
				.0005000000237487257,
				.2502501308917999,
				.999500036239624,
				.23464077711105347,
				.0005000000237487257,
				.23464077711105347,
				.999500036239624,
				.21903136372566223,
				.0005000000237487257,
				.21903136372566223,
				.999500036239624,
				.20342199504375458,
				.0005000000237487257,
				.20342199504375458,
				.999500036239624,
				.18781261146068573,
				.0005000000237487257,
				.18781261146068573,
				.999500036239624,
				.1722032129764557,
				.0005000000237487257,
				.1722032129764557,
				.999500036239624,
				.15659382939338684,
				.0005000000237487257,
				.15659382939338684,
				.999500036239624,
				.1409844309091568,
				.0005000000237487257,
				.1409844309091568,
				.999500036239624,
				.12537509202957153,
				.0005000000237487257,
				.12537509202957153,
				.999500036239624,
				.10976571589708328,
				.0005000000237487257,
				.10976571589708328,
				.999500036239624,
				.09415630996227264,
				.0005000000237487257,
				.09415630996227264,
				.999500036239624,
				.0785469338297844,
				.0005000000237487257,
				.0785469338297844,
				.999500036239624,
				.06293755769729614,
				.0005000000237487257,
				.06293755769729614,
				.999500036239624,
				.04732821509242058,
				.0005000000237487257,
				.04732821509242058,
				.999500036239624,
				.03171880915760994,
				.0005000000237487257,
				.03171880915760994,
				.999500036239624,
				.01610940508544445,
				.0005000000237487257,
				.01610940508544445,
				.999500036239624,
				.0005000000237487257,
				.0005000000237487257,
				.0005000000237487257,
				.999500036239624
			],
			"normals": [
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1,
				0,
				0,
				-1
			],
			"tangents": [
				.9807853698730469,
				.19508999586105347,
				0,
				-1,
				.9891765713691711,
				.1467302292585373,
				0,
				-1,
				.9891765713691711,
				.14673011004924774,
				0,
				-1,
				.9807853698730469,
				.19508996605873108,
				0,
				-1,
				.956940233707428,
				.29028478264808655,
				0,
				-1,
				.9569403529167175,
				.2902846932411194,
				0,
				-1,
				.9238794445991516,
				.3826836049556732,
				0,
				-1,
				.9238794445991516,
				.38268372416496277,
				0,
				-1,
				.8819212913513184,
				.4713965952396393,
				0,
				-1,
				.8819212913513184,
				.47139671444892883,
				0,
				-1,
				.831469714641571,
				.5555701851844788,
				0,
				-1,
				.831469714641571,
				.555570125579834,
				0,
				-1,
				.7730105519294739,
				.6343930959701538,
				0,
				-1,
				.7730105519294739,
				.6343931555747986,
				0,
				-1,
				.7071066498756409,
				.7071068286895752,
				0,
				-1,
				.7071065902709961,
				.7071069478988647,
				0,
				-1,
				.6343928575515747,
				.773010790348053,
				0,
				-1,
				.6343929171562195,
				.773010790348053,
				0,
				-1,
				.5555701851844788,
				.8314695954322815,
				0,
				-1,
				.5555701851844788,
				.8314695954322815,
				0,
				-1,
				.47139665484428406,
				.8819212913513184,
				0,
				-1,
				.4713967442512512,
				.8819212317466736,
				0,
				-1,
				.38268372416496277,
				.9238794445991516,
				0,
				-1,
				.3826838433742523,
				.9238794445991516,
				0,
				-1,
				.2902844250202179,
				.9569403529167175,
				0,
				-1,
				.2902843952178955,
				.9569404721260071,
				0,
				-1,
				.19509007036685944,
				.9807853698730469,
				0,
				-1,
				.19509008526802063,
				.9807853698730469,
				0,
				-1,
				.09801734983921051,
				.9951847195625305,
				0,
				-1,
				.0980173647403717,
				.9951847195625305,
				0,
				-1,
				0,
				1,
				0,
				-1,
				0,
				1,
				0,
				-1,
				-.0980197936296463,
				.9951844811439514,
				0,
				-1,
				-.09801986068487167,
				.9951844811439514,
				0,
				-1,
				-.1950930655002594,
				.9807847738265991,
				0,
				-1,
				-.19509319961071014,
				.9807846546173096,
				0,
				-1,
				-.2902877628803253,
				.9569393396377563,
				0,
				-1,
				-.2902875542640686,
				.9569394588470459,
				0,
				-1,
				-.38268622756004333,
				.9238783717155457,
				0,
				-1,
				-.3826860785484314,
				.9238783717155457,
				0,
				-1,
				-.4713992774486542,
				.8819199204444885,
				0,
				-1,
				-.47139933705329895,
				.881919801235199,
				0,
				-1,
				-.5555722117424011,
				.8314682841300964,
				0,
				-1,
				-.5555723905563354,
				.8314682245254517,
				0,
				-1,
				-.6343949437141418,
				.773009181022644,
				0,
				-1,
				-.6343947649002075,
				.7730092406272888,
				0,
				-1,
				-.7071081399917603,
				.7071053981781006,
				0,
				-1,
				-.7071080803871155,
				.7071054577827454,
				0,
				-1,
				-.7730115056037903,
				.6343919634819031,
				0,
				-1,
				-.7730114459991455,
				.6343920826911926,
				0,
				-1,
				-.8314706683158875,
				.5555686354637146,
				0,
				-1,
				-.8314706087112427,
				.5555686950683594,
				0,
				-1,
				-.8819220662117004,
				.47139522433280945,
				0,
				-1,
				-.8819219470024109,
				.4713953733444214,
				0,
				-1,
				-.9238800406455994,
				.3826822340488434,
				0,
				-1,
				-.9238800406455994,
				.3826823830604553,
				0,
				-1,
				-.9569406509399414,
				.2902836799621582,
				0,
				-1,
				-.9569405913352966,
				.2902837097644806,
				0,
				-1,
				-.9807854294776917,
				.19508951902389526,
				0,
				-1,
				-.9807854294776917,
				.19508948922157288,
				0,
				-1,
				-.9951848387718201,
				.0980163961648941,
				0,
				-1,
				-.9951848387718201,
				.09801633656024933,
				0,
				-1,
				-1,
				0,
				0,
				-1,
				-1,
				0,
				0,
				-1,
				-.9951847195625305,
				-.09801767766475677,
				0,
				-1,
				-.9951847195625305,
				-.0980176329612732,
				0,
				-1,
				-.9807852506637573,
				-.1950903683900833,
				0,
				-1,
				-.9807852506637573,
				-.19509032368659973,
				0,
				-1,
				-.9569405913352966,
				-.2902839481830597,
				0,
				-1,
				-.9569405913352966,
				-.2902839183807373,
				0,
				-1,
				-.9238796234130859,
				-.3826831579208374,
				0,
				-1,
				-.9238796234130859,
				-.3826832175254822,
				0,
				-1,
				-.8819214105606079,
				-.47139644622802734,
				0,
				-1,
				-.8819212913513184,
				-.4713965952396393,
				0,
				-1,
				-.8314698934555054,
				-.5555698275566101,
				0,
				-1,
				-.8314698934555054,
				-.5555698275566101,
				0,
				-1,
				-.7730112075805664,
				-.6343923211097717,
				0,
				-1,
				-.7730112671852112,
				-.6343923211097717,
				0,
				-1,
				-.7071078419685364,
				-.7071056962013245,
				0,
				-1,
				-.7071077823638916,
				-.7071056962013245,
				0,
				-1,
				-.6343937516212463,
				-.7730100750923157,
				0,
				-1,
				-.6343937516212463,
				-.7730100750923157,
				0,
				-1,
				-.5555710792541504,
				-.8314690589904785,
				0,
				-1,
				-.5555710792541504,
				-.8314690589904785,
				0,
				-1,
				-.4713975787162781,
				-.8819208741188049,
				0,
				-1,
				-.4713974893093109,
				-.8819208741188049,
				0,
				-1,
				-.3826844096183777,
				-.923879086971283,
				0,
				-1,
				-.3826844394207001,
				-.923879086971283,
				0,
				-1,
				-.29028576612472534,
				-.9569399952888489,
				0,
				-1,
				-.29028576612472534,
				-.9569399952888489,
				0,
				-1,
				-.19509108364582062,
				-.9807851314544678,
				0,
				-1,
				-.1950909048318863,
				-.9807851314544678,
				0,
				-1,
				-.09801770001649857,
				-.9951847195625305,
				0,
				-1,
				-.09801767021417618,
				-.9951847195625305,
				0,
				-1,
				0,
				-1,
				0,
				-1,
				0,
				-1,
				0,
				-1,
				.0980161502957344,
				-.9951848387718201,
				0,
				-1,
				.09801610559225082,
				-.9951848387718201,
				0,
				-1,
				.19508934020996094,
				-.9807854294776917,
				0,
				-1,
				.19508934020996094,
				-.9807854294776917,
				0,
				-1,
				.2902841567993164,
				-.9569404721260071,
				0,
				-1,
				.2902842164039612,
				-.9569404721260071,
				0,
				-1,
				.3826828896999359,
				-.9238797426223755,
				0,
				-1,
				.38268300890922546,
				-.9238797426223755,
				0,
				-1,
				.4713960886001587,
				-.8819215893745422,
				0,
				-1,
				.47139623761177063,
				-.8819215893745422,
				0,
				-1,
				.5555698275566101,
				-.8314698934555054,
				0,
				-1,
				.5555699467658997,
				-.8314698934555054,
				0,
				-1,
				.6343926787376404,
				-.7730109095573425,
				0,
				-1,
				.6343926787376404,
				-.7730109095573425,
				0,
				-1,
				.7071062326431274,
				-.7071072459220886,
				0,
				-1,
				.7071061134338379,
				-.7071073651313782,
				0,
				-1,
				.7730104923248291,
				-.6343932747840881,
				0,
				-1,
				.7730105519294739,
				-.6343930959701538,
				0,
				-1,
				.8314694762229919,
				-.5555705428123474,
				0,
				-1,
				.8314694762229919,
				-.5555704832077026,
				0,
				-1,
				.8819210529327393,
				-.4713972806930542,
				0,
				-1,
				.8819210529327393,
				-.4713973104953766,
				0,
				-1,
				.9238794445991516,
				-.3826836943626404,
				0,
				-1,
				.9238794445991516,
				-.38268354535102844,
				0,
				-1,
				.956940233707428,
				-.2902848720550537,
				0,
				-1,
				.956940233707428,
				-.29028478264808655,
				0,
				-1,
				.9807852506637573,
				-.19509069621562958,
				0,
				-1,
				.9807852506637573,
				-.1950906366109848,
				0,
				-1,
				.9951847195625305,
				-.09801755100488663,
				0,
				-1,
				.9951847195625305,
				-.09801751375198364,
				0,
				-1,
				1,
				0,
				0,
				-1,
				1,
				0,
				0,
				-1,
				.9987955093383789,
				.04906764253973961,
				0,
				-1,
				.9987955093383789,
				.049067530781030655,
				0,
				-1
			],
			"indices": [
				0,
				1,
				2,
				0,
				3,
				1,
				4,
				3,
				0,
				4,
				5,
				3,
				6,
				5,
				4,
				6,
				7,
				5,
				8,
				7,
				6,
				8,
				9,
				7,
				10,
				9,
				8,
				10,
				11,
				9,
				12,
				11,
				10,
				12,
				13,
				11,
				14,
				13,
				12,
				14,
				15,
				13,
				16,
				15,
				14,
				16,
				17,
				15,
				18,
				17,
				16,
				18,
				19,
				17,
				20,
				19,
				18,
				20,
				21,
				19,
				22,
				21,
				20,
				22,
				23,
				21,
				24,
				23,
				22,
				24,
				25,
				23,
				26,
				25,
				24,
				26,
				27,
				25,
				28,
				27,
				26,
				28,
				29,
				27,
				30,
				29,
				28,
				30,
				31,
				29,
				32,
				31,
				30,
				32,
				33,
				31,
				34,
				33,
				32,
				34,
				35,
				33,
				36,
				35,
				34,
				36,
				37,
				35,
				38,
				37,
				36,
				38,
				39,
				37,
				40,
				39,
				38,
				40,
				41,
				39,
				42,
				41,
				40,
				42,
				43,
				41,
				44,
				43,
				42,
				44,
				45,
				43,
				46,
				45,
				44,
				46,
				47,
				45,
				48,
				47,
				46,
				48,
				49,
				47,
				50,
				49,
				48,
				50,
				51,
				49,
				52,
				51,
				50,
				52,
				53,
				51,
				54,
				53,
				52,
				54,
				55,
				53,
				56,
				55,
				54,
				56,
				57,
				55,
				58,
				57,
				56,
				58,
				59,
				57,
				60,
				59,
				58,
				60,
				61,
				59,
				62,
				61,
				60,
				62,
				63,
				61,
				64,
				63,
				62,
				64,
				65,
				63,
				66,
				65,
				64,
				66,
				67,
				65,
				68,
				67,
				66,
				68,
				69,
				67,
				70,
				69,
				68,
				70,
				71,
				69,
				72,
				71,
				70,
				72,
				73,
				71,
				74,
				73,
				72,
				74,
				75,
				73,
				76,
				75,
				74,
				76,
				77,
				75,
				78,
				77,
				76,
				78,
				79,
				77,
				80,
				79,
				78,
				80,
				81,
				79,
				82,
				81,
				80,
				82,
				83,
				81,
				84,
				83,
				82,
				84,
				85,
				83,
				86,
				85,
				84,
				86,
				87,
				85,
				88,
				87,
				86,
				88,
				89,
				87,
				90,
				89,
				88,
				90,
				91,
				89,
				92,
				91,
				90,
				92,
				93,
				91,
				94,
				93,
				92,
				94,
				95,
				93,
				96,
				95,
				94,
				96,
				97,
				95,
				98,
				97,
				96,
				98,
				99,
				97,
				100,
				99,
				98,
				100,
				101,
				99,
				102,
				101,
				100,
				102,
				103,
				101,
				104,
				103,
				102,
				104,
				105,
				103,
				106,
				105,
				104,
				106,
				107,
				105,
				108,
				107,
				106,
				108,
				109,
				107,
				110,
				109,
				108,
				110,
				111,
				109,
				112,
				111,
				110,
				112,
				113,
				111,
				114,
				113,
				112,
				114,
				115,
				113,
				116,
				115,
				114,
				116,
				117,
				115,
				118,
				117,
				116,
				118,
				119,
				117,
				120,
				119,
				118,
				120,
				121,
				119,
				122,
				121,
				120,
				122,
				123,
				121,
				124,
				123,
				122,
				124,
				125,
				123,
				126,
				125,
				124,
				126,
				127,
				125,
				128,
				127,
				126,
				128,
				129,
				127
			]
		}],
		textures: [
			{
				"id": "158243d61dc7a314ca57e3dcbf5663c9",
				"name": "FX_TEX_Trail_03",
				"assetPath": "Assets/ReverseEngineering/FXTouch/Source/Texture2D/FX_TEX_Trail_03.png",
				"guid": "158243d61dc7a314ca57e3dcbf5663c9",
				"exportedFile": "assets/FX_TEX_Trail_03.png",
				"filterMode": "Bilinear",
				"wrapU": "Repeat",
				"wrapV": "Repeat",
				"srgb": true,
				"mipmaps": false,
				"width": 256,
				"height": 256
			},
			{
				"id": "2a8df25b3282f244c978282fb93a3dee",
				"name": "FX_TEX_Triangle_02_1",
				"assetPath": "Assets/ReverseEngineering/FXTouch/Source/Texture2D/FX_TEX_Triangle_02_1.png",
				"guid": "2a8df25b3282f244c978282fb93a3dee",
				"exportedFile": "assets/FX_TEX_Triangle_02_1.png",
				"filterMode": "Bilinear",
				"wrapU": "Clamp",
				"wrapV": "Clamp",
				"srgb": true,
				"mipmaps": false,
				"width": 256,
				"height": 128
			},
			{
				"id": "3fafa7cf99bfd8147aa9780956442584",
				"name": "FX_TEX_Grad_Ring3",
				"assetPath": "Assets/ReverseEngineering/FXTouch/Source/Texture2D/FX_TEX_Grad_Ring3.png",
				"guid": "3fafa7cf99bfd8147aa9780956442584",
				"exportedFile": "assets/FX_TEX_Grad_Ring3.png",
				"filterMode": "Bilinear",
				"wrapU": "Clamp",
				"wrapV": "Clamp",
				"srgb": true,
				"mipmaps": false,
				"width": 256,
				"height": 128
			},
			{
				"id": "5530e324b4f43c34bb3cd5a4a1785e5b",
				"name": "FX_TEX_Circle_01",
				"assetPath": "Assets/ReverseEngineering/FXTouch/Source/Texture2D/FX_TEX_Circle_01.png",
				"guid": "5530e324b4f43c34bb3cd5a4a1785e5b",
				"exportedFile": "assets/FX_TEX_Circle_01.png",
				"filterMode": "Bilinear",
				"wrapU": "Repeat",
				"wrapV": "Repeat",
				"srgb": true,
				"mipmaps": false,
				"width": 256,
				"height": 256
			}
		],
		dependencies: [
			{
				"assetPath": "Assets/ReverseEngineering/FXTouch/Rebuilt/Materials/FX_MAT_TouchFXTrail_Rebuilt.mat",
				"guid": "2552f33a8c6957a478a997f0376966cf",
				"sha256": "7383974259159ce98fc93cada04eabbc5df530fa61175544c756dea3439d0959"
			},
			{
				"assetPath": "Assets/ReverseEngineering/FXTouch/Rebuilt/Materials/FX_MAT_Touch_Cross2_Rebuilt.mat",
				"guid": "5345d2ce9bc58bb4793ae21d8f7ce144",
				"sha256": "af52a8676c40ed2ed3087967bbbb36c36f595f0886c8cd292c3855cce6cbac3e"
			},
			{
				"assetPath": "Assets/ReverseEngineering/FXTouch/Rebuilt/Materials/FX_MAT_Touch_Tri2_Rebuilt.mat",
				"guid": "b027989c415033840b9024d56a5c58c5",
				"sha256": "94add25ef8443dd5088510433394cddf0760d880565b24dff4a733589dd015e6"
			},
			{
				"assetPath": "Assets/ReverseEngineering/FXTouch/Rebuilt/Materials/FX_MAT_Touch_Tri3_Rebuilt.mat",
				"guid": "9c98811e9c37e0a44a74cefb3a5eefd0",
				"sha256": "1b4eccdf21ad0cd0525db99ecef55dbab2baae80e4f3e1b35b7082d6aab877cd"
			},
			{
				"assetPath": "Assets/ReverseEngineering/FXTouch/Rebuilt/Prefabs/FX_Touch_Rebuilt.prefab",
				"guid": "e0c848aca1d21e746889c8b625460def",
				"sha256": "f17116f250d63dfe4cd5aaeace92a0d484b90265e66e4a5e69d81f79045ec14f"
			},
			{
				"assetPath": "Assets/ReverseEngineering/FXTouch/Rebuilt/Scenes/FXTouchPreview.unity",
				"guid": "433422dc528caad4f94ffd9ea3ad33ae",
				"sha256": "8ffd5e543594ace0ecaf3dc7fd6689617cc578e0944706de9b82f35aab47c0a6"
			},
			{
				"assetPath": "Assets/ReverseEngineering/FXTouch/Rebuilt/Scripts/FXTouchClickTester.cs",
				"guid": "0ef2203a4fe3feb4fbfb669ed01df43d",
				"sha256": "c767a33446f8d0483569f3b6c1b451a37da0f45111b05f39a3734a9714ad06de"
			},
			{
				"assetPath": "Assets/ReverseEngineering/FXTouch/Rebuilt/Scripts/FXTouchRebuilt.cs",
				"guid": "669c159983f026947b7b3875ae0c9cfb",
				"sha256": "174356c883624adb5565b0834e8d25017c8ce080881a315a0459ba347bbdba0b"
			},
			{
				"assetPath": "Assets/ReverseEngineering/FXTouch/Rebuilt/Scripts/FxTrailTimeScaleRebuilt.cs",
				"guid": "70557a6116d096840965b9ee63841ee5",
				"sha256": "b5e7ec9bcc69c3ea9f8848e33e872e40530840d91c977e16f809354784405d77"
			},
			{
				"assetPath": "Assets/ReverseEngineering/FXTouch/Rebuilt/Scripts/MXFinalBloomRendererFeatureRebuilt.cs",
				"guid": "42682d1748c43b94d867588a5126a04f",
				"sha256": "6a289c85b6033520d817c937a002d772150f714fe124b015051fc7829145bcc4"
			},
			{
				"assetPath": "Assets/ReverseEngineering/FXTouch/Rebuilt/Shaders/FXTouchAdditive.shader",
				"guid": "a566f8842f1eb604b9621f3bd7b8c69d",
				"sha256": "43a7cf37eafbce5e1bc5aecb55ef64102ba356996f27ae24f8606f8ae85b39d1"
			},
			{
				"assetPath": "Assets/ReverseEngineering/FXTouch/Rebuilt/Shaders/FXTouchAlphaBlendAdd.shader",
				"guid": "154cfd2c2e113774692a9781b510c880",
				"sha256": "a56a63fe8b47ac2c016ad02d86d4bda134dc9999bdada7bce9fea7513a65da96"
			},
			{
				"assetPath": "Assets/ReverseEngineering/FXTouch/Rebuilt/Shaders/FXTouchTriangleDissolve.shader",
				"guid": "d65fb8e144a6db542a7bdc99fd8b52dc",
				"sha256": "5ccfd7a0f6624005f1d9985177f381f1d71eb271fc399cf11c21a9131fdab932"
			},
			{
				"assetPath": "Assets/ReverseEngineering/FXTouch/Rebuilt/Shaders/MXFinalBloomRebuilt.shader",
				"guid": "de788bb2809972e46941ce8aceb88cc5",
				"sha256": "c95272e6f98c646460436fdb15ffd5a8593c6af1289fa903b9dd0d9b4b677257"
			},
			{
				"assetPath": "Assets/ReverseEngineering/FXTouch/Source/Mesh/Cylinder002.asset",
				"guid": "0b0aad4ff55733c4caa34a3dc86050bf",
				"sha256": "52f33c906dd7e65d4108849b7c49aa2f85f0b21dc2cecb5db782e1c805267027"
			},
			{
				"assetPath": "Assets/ReverseEngineering/FXTouch/Source/Mesh/FX_MESH_Triangle.asset",
				"guid": "0240170439d41d043a0b29e079eb77b2",
				"sha256": "488c1704f758f500d6cc7456470a6151b6239c6c79e7e26d248b822edf255067"
			},
			{
				"assetPath": "Assets/ReverseEngineering/FXTouch/Source/Texture2D/FX_TEX_Circle_01.png",
				"guid": "5530e324b4f43c34bb3cd5a4a1785e5b",
				"sha256": "3a8356e36f8437f21657c8edd5e5cf4dc7e7c8ba80f09c60b2cc5a7682e56c76"
			},
			{
				"assetPath": "Assets/ReverseEngineering/FXTouch/Source/Texture2D/FX_TEX_Grad_Ring3.png",
				"guid": "3fafa7cf99bfd8147aa9780956442584",
				"sha256": "b57c47be60a9e9f96a06e13b23eaf02965379af35506fb289f45ded143b75996"
			},
			{
				"assetPath": "Assets/ReverseEngineering/FXTouch/Source/Texture2D/FX_TEX_Trail_03.png",
				"guid": "158243d61dc7a314ca57e3dcbf5663c9",
				"sha256": "2dec0c4f636c937499c1a9f6a73f5868148d8e368082e244b8b83fae672319af"
			},
			{
				"assetPath": "Assets/ReverseEngineering/FXTouch/Source/Texture2D/FX_TEX_Triangle_02_1.png",
				"guid": "2a8df25b3282f244c978282fb93a3dee",
				"sha256": "03b3018367068daf82a97bf083d2336029a61d2e0e8672254711b9310ab66e97"
			},
			{
				"assetPath": "Assets/ReverseEngineering/Settings/FXTouchRenderer.asset",
				"guid": "a23937949da58924e9f31843aae9f7bf",
				"sha256": "3926fc901605da5d0b24fcf576fbcd8f7c82ac4f08d212e626489fa4e970cb53"
			},
			{
				"assetPath": "Assets/ReverseEngineering/Settings/FXTouchURP.asset",
				"guid": "26846571ebe115b459c08f14281fa27a",
				"sha256": "a90a4c55b3e3f18b6e36757916cea8cce7b54c6a13d1d74944ab491cc42a54bf"
			},
			{
				"assetPath": "Packages/com.unity.render-pipelines.universal/Runtime/Data/PostProcessData.asset",
				"guid": "41439944d30ece34e96484bdb6645b55",
				"sha256": "3f14995cf3236db107fec041068e768eeb604f499dd384f2969540ed64199b36"
			},
			{
				"assetPath": "Packages/com.unity.render-pipelines.universal/Runtime/Data/PostProcessData.cs",
				"guid": "572910c10080c0945a0ef731ccedc739",
				"sha256": "c85c4d0985ededa27e83f495378fa644a71b2bdaeff6a1af4a5a1de371b6cb50"
			},
			{
				"assetPath": "Packages/com.unity.render-pipelines.universal/Runtime/Data/UniversalRenderPipelineAsset.cs",
				"guid": "bf2edee5c58d82540a51f03df9d42094",
				"sha256": "b7d00510c088410a8c48bbe3b14963a9fc7be6aa8318fd175e7824f2c7a52870"
			},
			{
				"assetPath": "Packages/com.unity.render-pipelines.universal/Runtime/Data/XRSystemData.asset",
				"guid": "60e1133243b97e347b653163a8c01b64",
				"sha256": "c1c50f256cb9a4a154a689397e9c18c270d600aa7c51fb060a985b2eee533d8d"
			},
			{
				"assetPath": "Packages/com.unity.render-pipelines.universal/Runtime/Data/XRSystemData.cs",
				"guid": "307a736764ebbce44b54d72f8467b6fd",
				"sha256": "29cbe7bd1eb7d3f18433ad814dc3d99095185297229566985f7e4974eb0d52a4"
			},
			{
				"assetPath": "Packages/com.unity.render-pipelines.universal/Runtime/UniversalAdditionalCameraData.cs",
				"guid": "a79441f348de89743a2939f4d699eac1",
				"sha256": "bccfc8e6737de7bdb53dbe55150b725e60d374f90b6d185d750967c850e394a3"
			},
			{
				"assetPath": "Packages/com.unity.render-pipelines.universal/Runtime/UniversalAdditionalLightData.cs",
				"guid": "474bcb49853aa07438625e644c072ee6",
				"sha256": "a0bab36617de9a449576a18baeadc39f97583f8139327a76b0f774bf41014a1b"
			},
			{
				"assetPath": "Packages/com.unity.render-pipelines.universal/Runtime/UniversalRendererData.cs",
				"guid": "de640fe3d0db1804a85f9fc8f5cadab6",
				"sha256": "c8f5dad8fd08a47dc26bf002afc637475c68d6c5faa11da50ff8c7e9f5d262dc"
			},
			{
				"assetPath": "Packages/com.unity.render-pipelines.universal/Shaders/CameraMotionVectors.shader",
				"guid": "c56b7e0d4c7cb484e959caeeedae9bbf",
				"sha256": "8bd5883541db8f79a8c9731183427c8f6226b04eeb4e43ebd903ba7097ccdeec"
			},
			{
				"assetPath": "Packages/com.unity.render-pipelines.universal/Shaders/Debug/DebugReplacement.shader",
				"guid": "cf852408f2e174538bcd9b7fda1c5ae7",
				"sha256": "d48d8dbe5be5f27377f85b0af7e668c33a99d2d7ec5b79179836a59842d6af2a"
			},
			{
				"assetPath": "Packages/com.unity.render-pipelines.universal/Shaders/ObjectMotionVectors.shader",
				"guid": "7b3ede40266cd49a395def176e1bc486",
				"sha256": "6d1875f7b234e2b62a4284d2e5d849994ef0d90caf41f3fbaf2b21518217f532"
			},
			{
				"assetPath": "Packages/com.unity.render-pipelines.universal/Shaders/PostProcessing/Bloom.shader",
				"guid": "5f1864addb451f54bae8c86d230f736e",
				"sha256": "7bae06d33112dab463923bd36304bd4e645e791f64ccdaf7cc2555a13c7f8d86"
			},
			{
				"assetPath": "Packages/com.unity.render-pipelines.universal/Shaders/PostProcessing/BokehDepthOfField.shader",
				"guid": "2aed67ad60045d54ba3a00c91e2d2631",
				"sha256": "4fc62d901b13bbd24ce4247dffe7e6404892ae7e9c565a7b12b9344446bbc337"
			},
			{
				"assetPath": "Packages/com.unity.render-pipelines.universal/Shaders/PostProcessing/CameraMotionBlur.shader",
				"guid": "1edcd131364091c46a17cbff0b1de97a",
				"sha256": "9e896b3f76a74f58a48f810af796b3ec0cb560ceb207a6a801054fb42e6a3898"
			},
			{
				"assetPath": "Packages/com.unity.render-pipelines.universal/Shaders/PostProcessing/EdgeAdaptiveSpatialUpsampling.shader",
				"guid": "562b7ae4f629f144aa97780546fce7c6",
				"sha256": "9948febdd09969d8661073f49a7c3cfb25a2887a420a620e03c80f6ca8cad1fd"
			},
			{
				"assetPath": "Packages/com.unity.render-pipelines.universal/Shaders/PostProcessing/FinalPost.shader",
				"guid": "c49e63ed1bbcb334780a3bd19dfed403",
				"sha256": "982be450a24dbdb7718062cb4bef6fb471017c704a2abd8c53a4d8a0cff45a61"
			},
			{
				"assetPath": "Packages/com.unity.render-pipelines.universal/Shaders/PostProcessing/GaussianDepthOfField.shader",
				"guid": "5e7134d6e63e0bc47a1dd2669cedb379",
				"sha256": "6788bf176b5ee4562eac36187bbd26373d9d1cdd7749e12c68745e875240d3d7"
			},
			{
				"assetPath": "Packages/com.unity.render-pipelines.universal/Shaders/PostProcessing/LensFlareDataDriven.shader",
				"guid": "6cda457ac28612740adb23da5d39ea92",
				"sha256": "dd604107b7e9e9ba273571803cd9222585ccc943168109f97b032cde86e3c78f"
			},
			{
				"assetPath": "Packages/com.unity.render-pipelines.universal/Shaders/PostProcessing/LutBuilderHdr.shader",
				"guid": "ec9fec698a3456d4fb18cf8bacb7a2bc",
				"sha256": "ef502a556804294d95be821bc7b334f9c0191a93a86e560d05946767da1be35f"
			},
			{
				"assetPath": "Packages/com.unity.render-pipelines.universal/Shaders/PostProcessing/LutBuilderLdr.shader",
				"guid": "65df88701913c224d95fc554db28381a",
				"sha256": "f062d1d1e4c8923e1dbd2883a364af7914003f026cc296aabf198e6afaef85e0"
			},
			{
				"assetPath": "Packages/com.unity.render-pipelines.universal/Shaders/PostProcessing/PaniniProjection.shader",
				"guid": "a15b78cf8ca26ca4fb2090293153c62c",
				"sha256": "0968c0d32e1b7718e830314a026bcd694ee9b1f10299d148ebe68cedc773d528"
			},
			{
				"assetPath": "Packages/com.unity.render-pipelines.universal/Shaders/PostProcessing/ScalingSetup.shader",
				"guid": "e8ee25143a34b8c4388709ea947055d1",
				"sha256": "13cdac32eed182c2a6ff75ea8c25482218920d963d979f7758af8ed2d023c65a"
			},
			{
				"assetPath": "Packages/com.unity.render-pipelines.universal/Shaders/PostProcessing/StopNaN.shader",
				"guid": "1121bb4e615ca3c48b214e79e841e823",
				"sha256": "950b8b9b67cfac8e5d436952afe87bfba0cbb103d33c0a75f4e480239d4f89b3"
			},
			{
				"assetPath": "Packages/com.unity.render-pipelines.universal/Shaders/PostProcessing/SubpixelMorphologicalAntialiasing.shader",
				"guid": "63eaba0ebfb82cc43bde059b4a8c65f6",
				"sha256": "8e2e9149e8b45503f164fc0059785384e046e0bc95e48d5105f85f80bc8a2638"
			},
			{
				"assetPath": "Packages/com.unity.render-pipelines.universal/Shaders/PostProcessing/UberPost.shader",
				"guid": "e7857e9d0c934dc4f83f270f8447b006",
				"sha256": "3e657a7b06a7cb4264c3b57aa626807ad2244c3eba6c879b21b8788e6d8a280b"
			},
			{
				"assetPath": "Packages/com.unity.render-pipelines.universal/Shaders/Utils/Blit.shader",
				"guid": "c17132b1f77d20942aa75f8429c0f8bc",
				"sha256": "b378313c13f70ec540efd35c0c6f5c3544f49ebfece8082c508da2f74af92cf3"
			},
			{
				"assetPath": "Packages/com.unity.render-pipelines.universal/Shaders/Utils/CopyDepth.shader",
				"guid": "d6dae50ee9e1bfa4db75f19f99355220",
				"sha256": "2ebef950f3f0d115d4d66c5f9f70b736956feed06d27ca164363205b3d0d14cb"
			},
			{
				"assetPath": "Packages/com.unity.render-pipelines.universal/Shaders/Utils/CoreBlit.shader",
				"guid": "93446b5c5339d4f00b85c159e1159b7c",
				"sha256": "b820e181ccb3e9a3ad541140f8653aa7174896fd340ee6c396677ac40536e74b"
			},
			{
				"assetPath": "Packages/com.unity.render-pipelines.universal/Shaders/Utils/CoreBlitColorAndDepth.shader",
				"guid": "d104b2fc1ca6445babb8e90b0758136b",
				"sha256": "98ec3a4073d017c3b653e95f2327a90c8d8655ca4ced66d943e53901b00e79de"
			},
			{
				"assetPath": "Packages/com.unity.render-pipelines.universal/Shaders/Utils/FallbackError.shader",
				"guid": "e6e9a19c3678ded42a3bc431ebef7dbd",
				"sha256": "1cefe0ba3cf4f53c3ef92411db352c7b82bb9bd90a8ab2c984a7c6d6081113f8"
			},
			{
				"assetPath": "Packages/com.unity.render-pipelines.universal/Shaders/Utils/MaterialError.shader",
				"guid": "5fd9a8feb75a4b5894c241777f519d4e",
				"sha256": "20bea11f5ba65b90a48e04a1625c0784a8c371bc8d073fc56a462207bfb6c4f5"
			},
			{
				"assetPath": "Packages/com.unity.render-pipelines.universal/Shaders/Utils/Sampling.shader",
				"guid": "04c410c9937594faa893a11dceb85f7e",
				"sha256": "61b100507ed0dcbd08439b2aa50ea22207b0efc5f959eaf5da1788bfc2bc14f1"
			},
			{
				"assetPath": "Packages/com.unity.render-pipelines.universal/Shaders/Utils/ScreenSpaceShadows.shader",
				"guid": "0f854b35a0cf61a429bd5dcfea30eddd",
				"sha256": "1e3e6e512b04ef83547044dbc03ea7d6fdcac606132b5d987a14ec90ca5b473a"
			},
			{
				"assetPath": "Packages/com.unity.render-pipelines.universal/Shaders/Utils/StencilDeferred.shader",
				"guid": "e9155b26e1bc55942a41e518703fe304",
				"sha256": "a8697154ee1ddaa273640b02cd2f63d46547015f6b901b5c5a4da9edf008b926"
			},
			{
				"assetPath": "Packages/com.unity.render-pipelines.universal/Shaders/XR/XRMirrorView.shader",
				"guid": "d5a307c014552314b9f560906d708772",
				"sha256": "02ec1c7a2b91d76cfa1f8dd007efcad4a924ad0a59d1170ba31f097fb85da2a3"
			},
			{
				"assetPath": "Packages/com.unity.render-pipelines.universal/Shaders/XR/XROcclusionMesh.shader",
				"guid": "4431b1f1f743fbf4eb310a967890cbea",
				"sha256": "51465c0b8ea14476cbfc6666733f1cfc656bc0465ae2636155cd48651ea3f195"
			},
			{
				"assetPath": "Packages/com.unity.render-pipelines.universal/Textures/BlueNoise16/L/LDR_LLL1_0.png",
				"guid": "81200413a40918d4d8702e94db29911c",
				"sha256": "cf5280f77247d7a029c4e6c7c37d3ca233ad1189e39703608b5224b425032036"
			},
			{
				"assetPath": "Packages/com.unity.render-pipelines.universal/Textures/BlueNoise16/L/LDR_LLL1_1.png",
				"guid": "d50c5e07c9911a74982bddf7f3075e7b",
				"sha256": "bb962e645c074d7ccaa05da10dfc63d300552845b1c60220199697f452bbee9e"
			},
			{
				"assetPath": "Packages/com.unity.render-pipelines.universal/Textures/BlueNoise16/L/LDR_LLL1_10.png",
				"guid": "96aaab9cc247d0b4c98132159688c1af",
				"sha256": "4354c6a217a5add3c614a7a59d6e04e5d1be14d2937364f281fd1919bf37d013"
			},
			{
				"assetPath": "Packages/com.unity.render-pipelines.universal/Textures/BlueNoise16/L/LDR_LLL1_11.png",
				"guid": "fc3fa8f108657e14486697c9a84ccfc5",
				"sha256": "490f1ac6e0ade24d8c115dc7ec3c08672a84ea9e10bbb246b2eb7adb7ce96853"
			},
			{
				"assetPath": "Packages/com.unity.render-pipelines.universal/Textures/BlueNoise16/L/LDR_LLL1_12.png",
				"guid": "bfed3e498947fcb4890b7f40f54d85b9",
				"sha256": "bd62e15d43dfa805782d6461c433f274fbeaf8d60a608672a42d7a2b0e691062"
			},
			{
				"assetPath": "Packages/com.unity.render-pipelines.universal/Textures/BlueNoise16/L/LDR_LLL1_13.png",
				"guid": "d512512f4af60a442ab3458489412954",
				"sha256": "75cf9d9e8155501810bd6d5dae4cc12a2ef1d530a7c133227db7efaba0660d01"
			},
			{
				"assetPath": "Packages/com.unity.render-pipelines.universal/Textures/BlueNoise16/L/LDR_LLL1_14.png",
				"guid": "47a45908f6db0cb44a0d5e961143afec",
				"sha256": "e8576a7250ddc398e69b3821af0a8a7bf1c981c26e0eb326c867c3ad13eaaed5"
			},
			{
				"assetPath": "Packages/com.unity.render-pipelines.universal/Textures/BlueNoise16/L/LDR_LLL1_15.png",
				"guid": "4dcc0502f8586f941b5c4a66717205e8",
				"sha256": "284607d8ee7b80d7fcebf53193a5477c3cc06903e271a2ff665e0354656c14c6"
			},
			{
				"assetPath": "Packages/com.unity.render-pipelines.universal/Textures/BlueNoise16/L/LDR_LLL1_16.png",
				"guid": "9d92991794bb5864c8085468b97aa067",
				"sha256": "b8c896444fd218e10698906269f949fedd33c3e81a6a52e4da812b91252b656f"
			},
			{
				"assetPath": "Packages/com.unity.render-pipelines.universal/Textures/BlueNoise16/L/LDR_LLL1_17.png",
				"guid": "14381521ff11cb74abe3fe65401c23be",
				"sha256": "852571a69ae73632915feaed17a45f50da76c7653a287a55de1782263bf03a9f"
			},
			{
				"assetPath": "Packages/com.unity.render-pipelines.universal/Textures/BlueNoise16/L/LDR_LLL1_18.png",
				"guid": "d36f0fe53425e08499a2333cf423634c",
				"sha256": "6f5093fca5e4031f76f52d0e30d4f104755316712544e142c6af5f5726e92f54"
			},
			{
				"assetPath": "Packages/com.unity.render-pipelines.universal/Textures/BlueNoise16/L/LDR_LLL1_19.png",
				"guid": "d4044ea2490d63b43aa1765f8efbf8a9",
				"sha256": "35b0d8d3ff3052f391b5ffc8c6f223e5ebb7a3698e3f1aa6e6869420540ac45c"
			},
			{
				"assetPath": "Packages/com.unity.render-pipelines.universal/Textures/BlueNoise16/L/LDR_LLL1_2.png",
				"guid": "1134690bf9216164dbc75050e35b7900",
				"sha256": "eb763adf35a97279b581663de8c692f47a89b556443d260b308e9b3b9c82fa9c"
			},
			{
				"assetPath": "Packages/com.unity.render-pipelines.universal/Textures/BlueNoise16/L/LDR_LLL1_20.png",
				"guid": "c9bd74624d8070f429e3f46d161f9204",
				"sha256": "727a57f9061f118e4c93c2e9c67712b5f56a041c91e9f2b7233eb6604d4cd3a1"
			},
			{
				"assetPath": "Packages/com.unity.render-pipelines.universal/Textures/BlueNoise16/L/LDR_LLL1_21.png",
				"guid": "d5c9b274310e5524ebe32a4e4da3df1f",
				"sha256": "8ae9b97ff3c2d4f565a34f63ad290b2e47996376d799ab705f575a69b4c1a07b"
			},
			{
				"assetPath": "Packages/com.unity.render-pipelines.universal/Textures/BlueNoise16/L/LDR_LLL1_22.png",
				"guid": "f69770e54f2823f43badf77916acad83",
				"sha256": "e5eeddcd318088182a6b011739793a77748e87e5e594502844d7662908bab7f8"
			},
			{
				"assetPath": "Packages/com.unity.render-pipelines.universal/Textures/BlueNoise16/L/LDR_LLL1_23.png",
				"guid": "10b6c6d22e73dea46a8ab36b6eebd629",
				"sha256": "472cdf0fd5b7905f6e46a41970f2fe12c7884f3c0578eb3e481d935113707917"
			},
			{
				"assetPath": "Packages/com.unity.render-pipelines.universal/Textures/BlueNoise16/L/LDR_LLL1_24.png",
				"guid": "a2ec5cbf5a9b64345ad3fab0912ddf7b",
				"sha256": "df44a2a080d3e22853343792f3c87a2a9f846c1da2ac5dafe11b6e99a839db14"
			},
			{
				"assetPath": "Packages/com.unity.render-pipelines.universal/Textures/BlueNoise16/L/LDR_LLL1_25.png",
				"guid": "1c3c6d69a645b804fa232004b96b7ad3",
				"sha256": "2f1a46bac549eb0efc5a3249ede54806b86145e61157e72939db3dfd1381dd66"
			},
			{
				"assetPath": "Packages/com.unity.render-pipelines.universal/Textures/BlueNoise16/L/LDR_LLL1_26.png",
				"guid": "d18a24d7b4ed50f4387993566d9d3ae2",
				"sha256": "f2a14a6057757e7cb859b5c5598e68bb09ba4a9e9a5e646dc8c210e1eab6f14e"
			},
			{
				"assetPath": "Packages/com.unity.render-pipelines.universal/Textures/BlueNoise16/L/LDR_LLL1_27.png",
				"guid": "c989e1ed85cf7154caa922fec53e6af6",
				"sha256": "6f4f4a048ac82a1747bf3c634289bd434f32ab3fdc7a7d4c5de5c2b9dff77c1a"
			},
			{
				"assetPath": "Packages/com.unity.render-pipelines.universal/Textures/BlueNoise16/L/LDR_LLL1_28.png",
				"guid": "ff47e5a0f105eb34883b973e51f4db62",
				"sha256": "bcd1b2274feaa7fda986457f3fdb83e28f679b08ec0d22e13dfe16710824f380"
			},
			{
				"assetPath": "Packages/com.unity.render-pipelines.universal/Textures/BlueNoise16/L/LDR_LLL1_29.png",
				"guid": "fa042edbfc40fbd4bad0ab9d505b1223",
				"sha256": "c444d0e6eaf51d9e9d0beb23e22afa81f44c8532103526d468a2159fdeb4fd32"
			},
			{
				"assetPath": "Packages/com.unity.render-pipelines.universal/Textures/BlueNoise16/L/LDR_LLL1_3.png",
				"guid": "7ce2118f74614a94aa8a0cdf2e6062c3",
				"sha256": "cfe506434c592237cf8f9e5ae2ada55a83946f8224dfe5d935afbd5ad6f324ef"
			},
			{
				"assetPath": "Packages/com.unity.render-pipelines.universal/Textures/BlueNoise16/L/LDR_LLL1_30.png",
				"guid": "896d9004736809c4fb5973b7c12eb8b9",
				"sha256": "9cfbf8d6dd085b1fc4841eecffe433ca9844d9c8d3dbd3619ea7fe0a32a3aeb9"
			},
			{
				"assetPath": "Packages/com.unity.render-pipelines.universal/Textures/BlueNoise16/L/LDR_LLL1_31.png",
				"guid": "179f794063d2a66478e6e726f84a65bc",
				"sha256": "9bd9e78ffe3c735e845ac622b9bea371b9bfd68339b7fcb472e3bd6f58789771"
			},
			{
				"assetPath": "Packages/com.unity.render-pipelines.universal/Textures/BlueNoise16/L/LDR_LLL1_4.png",
				"guid": "2ca97df9d1801e84a8a8f2c53cb744f0",
				"sha256": "29fa52bc2b45b894291df90239acdabcf05f20ee343723bb0bd6bb0a51db0b0f"
			},
			{
				"assetPath": "Packages/com.unity.render-pipelines.universal/Textures/BlueNoise16/L/LDR_LLL1_5.png",
				"guid": "e63eef8f54aa9dc4da9a5ac094b503b5",
				"sha256": "3177dd550d087a78f9aae2116e500034cf677643fee02b74fb92e1324bec9199"
			},
			{
				"assetPath": "Packages/com.unity.render-pipelines.universal/Textures/BlueNoise16/L/LDR_LLL1_6.png",
				"guid": "39451254daebd6d40b52899c1f1c0c1b",
				"sha256": "eda087de32456e271178730119c52641b5628d48fc782c38399f6b259ffcc121"
			},
			{
				"assetPath": "Packages/com.unity.render-pipelines.universal/Textures/BlueNoise16/L/LDR_LLL1_7.png",
				"guid": "c94ad916058dff743b0f1c969ddbe660",
				"sha256": "c08955fae20eeb607afdd3a6104df8d5ffe8c7920a9e9a493057aaa93897ecf0"
			},
			{
				"assetPath": "Packages/com.unity.render-pipelines.universal/Textures/BlueNoise16/L/LDR_LLL1_8.png",
				"guid": "ed5ea7ce59ca8ec4f9f14bf470a30f35",
				"sha256": "517c88d36520eb78bed54f8ade983e4bbf20e232515d79a25854774d9a8e769d"
			},
			{
				"assetPath": "Packages/com.unity.render-pipelines.universal/Textures/BlueNoise16/L/LDR_LLL1_9.png",
				"guid": "071e954febf155243a6c81e48f452644",
				"sha256": "519284e06252c1be8f6049559c06c0296acddaf6953398a6ab43d79b6ece06ec"
			},
			{
				"assetPath": "Packages/com.unity.render-pipelines.universal/Textures/FilmGrain/Large01.png",
				"guid": "fd2fd78b392986e42a12df2177d3b89c",
				"sha256": "5a362d4d91a1c00395bb5ead5b23933f213d51f1f46bf35e9d84d3fabcc41aa2"
			},
			{
				"assetPath": "Packages/com.unity.render-pipelines.universal/Textures/FilmGrain/Large02.png",
				"guid": "5cdee82a77d13994f83b8fdabed7c301",
				"sha256": "156bf1876f04533477c57a06821a01818ed6c8c88b937be6ba12d4ea1b6dbf7c"
			},
			{
				"assetPath": "Packages/com.unity.render-pipelines.universal/Textures/FilmGrain/Medium01.png",
				"guid": "1097e90e1306e26439701489f391a6c0",
				"sha256": "3c4037a5b64ff1ee65852038ea931871bf5ee4eeedec896be75362fe1bcd2785"
			},
			{
				"assetPath": "Packages/com.unity.render-pipelines.universal/Textures/FilmGrain/Medium02.png",
				"guid": "f0b67500f7fad3b4c9f2b13e8f41ba6e",
				"sha256": "3dd77147f8ff1acbe40a639c199500202d960f8db9fa26e9ca0bada483a531d8"
			},
			{
				"assetPath": "Packages/com.unity.render-pipelines.universal/Textures/FilmGrain/Medium03.png",
				"guid": "9930fb4528622b34687b00bbe6883de7",
				"sha256": "fd01f022f743c0d3508b37421b5070a2a6263d4d966ea4532902c5930880b312"
			},
			{
				"assetPath": "Packages/com.unity.render-pipelines.universal/Textures/FilmGrain/Medium04.png",
				"guid": "bd9e8c758250ef449a4b4bfaad7a2133",
				"sha256": "6e7ea6b73413a6dd244c9948351afa3838d8d606e1840c7d948544b62666c828"
			},
			{
				"assetPath": "Packages/com.unity.render-pipelines.universal/Textures/FilmGrain/Medium05.png",
				"guid": "510a2f57334933e4a8dbabe4c30204e4",
				"sha256": "b963d8d662439cb5047bebcddfd8e758b04eae4135ebbba89dde85f9151fbccf"
			},
			{
				"assetPath": "Packages/com.unity.render-pipelines.universal/Textures/FilmGrain/Medium06.png",
				"guid": "b4db8180660810945bf8d55ab44352ad",
				"sha256": "67645d1dde72645dbe45cdf17bce2493da1f9982f6717c203ac059d0a8a69d71"
			},
			{
				"assetPath": "Packages/com.unity.render-pipelines.universal/Textures/FilmGrain/Thin01.png",
				"guid": "654c582f7f8a5a14dbd7d119cbde215d",
				"sha256": "bed8cd1fc2f330638afd1707ff981b288c83f99c3fbbcc0dc0d9acbdc49683d9"
			},
			{
				"assetPath": "Packages/com.unity.render-pipelines.universal/Textures/FilmGrain/Thin02.png",
				"guid": "dd77ffd079630404e879388999033049",
				"sha256": "d0a2704d54931629bb5cec4e75ec2532355f36c38141b2a25a2c2e9fe3637367"
			},
			{
				"assetPath": "Packages/com.unity.render-pipelines.universal/Textures/SMAA/AreaTex.tga",
				"guid": "d1f1048909d55cd4fa1126ab998f617e",
				"sha256": "84779b2c0dd6ee236bccd3a2046404ffeb8fda5bf4b24857f59ec5c3bd1270cf"
			},
			{
				"assetPath": "Packages/com.unity.render-pipelines.universal/Textures/SMAA/SearchTex.tga",
				"guid": "51eee22c2a633ef4aada830eed57c3fd",
				"sha256": "96661ff73a56093bf2284bf4789027f33cd11d3203d2bde0f33cdd1d4336c89f"
			}
		]
	};
	//#endregion
	//#region packages/touch-effect/src/unity-runtime/curves.ts
	var clamp = (value, min, max) => Math.min(max, Math.max(min, value));
	var clamp01 = (value) => clamp(value, 0, 1);
	var finite = (value, fallback = 0) => Number.isFinite(value) ? value : fallback;
	var normalizeUnityCurve = (curve) => {
		const byTime = /* @__PURE__ */ new Map();
		(curve.keys.length ? curve.keys : [{
			time: 0,
			value: 1,
			inTangent: 0,
			outTangent: 0,
			inWeight: 1 / 3,
			outWeight: 1 / 3,
			weightedMode: 0
		}]).forEach((key) => {
			const time = clamp01(finite(key.time));
			byTime.set(time, {
				...key,
				time,
				value: finite(key.value),
				inTangent: finite(key.inTangent),
				outTangent: finite(key.outTangent),
				inWeight: finite(key.inWeight, 1 / 3),
				outWeight: finite(key.outWeight, 1 / 3),
				weightedMode: Math.round(finite(key.weightedMode))
			});
		});
		return {
			...curve,
			keys: [...byTime.values()].sort((a, b) => a.time - b.time)
		};
	};
	var normalizeUnityGradient = (gradient) => {
		const normalizeTimed = (source, fallback) => {
			const byTime = /* @__PURE__ */ new Map();
			(source.length ? source : [fallback]).forEach((key) => {
				const time = clamp01(finite(key.time));
				byTime.set(time, {
					...key,
					time
				});
			});
			return [...byTime.values()].sort((a, b) => a.time - b.time);
		};
		return {
			...gradient,
			colors: normalizeTimed(gradient.colors.map((key) => ({
				...key,
				color: {
					r: Math.max(0, finite(key.color.r)),
					g: Math.max(0, finite(key.color.g)),
					b: Math.max(0, finite(key.color.b)),
					a: clamp01(finite(key.color.a, 1))
				}
			})), {
				time: 0,
				color: {
					r: 1,
					g: 1,
					b: 1,
					a: 1
				}
			}),
			alphas: normalizeTimed(gradient.alphas.map((key) => ({
				...key,
				alpha: clamp01(finite(key.alpha, 1))
			})), {
				time: 0,
				alpha: 1
			})
		};
	};
	var evaluateUnityCurve = (curve, time) => {
		const keys = curve.keys;
		if (!keys.length) return 0;
		if (time <= keys[0].time) return keys[0].value;
		if (time >= keys[keys.length - 1].time) return keys[keys.length - 1].value;
		const rightIndex = keys.findIndex((key) => key.time >= time);
		const left = keys[rightIndex - 1];
		const right = keys[rightIndex];
		const duration = Math.max(right.time - left.time, 1e-6);
		const t = clamp01((time - left.time) / duration);
		const t2 = t * t;
		const t3 = t2 * t;
		return (2 * t3 - 3 * t2 + 1) * left.value + (t3 - 2 * t2 + t) * duration * left.outTangent + (-2 * t3 + 3 * t2) * right.value + (t3 - t2) * duration * right.inTangent;
	};
	var integrateSegment = (left, right, from, to) => {
		const duration = Math.max(right.time - left.time, 1e-6);
		const u0 = clamp01((from - left.time) / duration);
		const u1 = clamp01((to - left.time) / duration);
		const a = 2 * left.value - 2 * right.value + duration * (left.outTangent + right.inTangent);
		const b = -3 * left.value + 3 * right.value - duration * (2 * left.outTangent + right.inTangent);
		const c = duration * left.outTangent;
		const primitive = (u) => a * u ** 4 / 4 + b * u ** 3 / 3 + c * u ** 2 / 2 + left.value * u;
		return duration * (primitive(u1) - primitive(u0));
	};
	var integrateUnityCurve = (curve, from, to) => {
		if (from === to || !curve.keys.length) return 0;
		if (from > to) return -integrateUnityCurve(curve, to, from);
		const keys = curve.keys;
		let cursor = from;
		let sum = 0;
		if (cursor < keys[0].time) {
			const end = Math.min(to, keys[0].time);
			sum += (end - cursor) * keys[0].value;
			cursor = end;
		}
		for (let index = 0; index < keys.length - 1 && cursor < to; index += 1) {
			const left = keys[index];
			const right = keys[index + 1];
			const start = Math.max(cursor, left.time);
			const end = Math.min(to, right.time);
			if (end > start) sum += integrateSegment(left, right, start, end);
			cursor = Math.max(cursor, end);
		}
		if (cursor < to) sum += (to - cursor) * keys[keys.length - 1].value;
		return sum;
	};
	var evaluateMinMaxCurve = (curve, time, random01) => {
		if (curve.mode === "TwoConstants") return curve.constantMin + (curve.constantMax - curve.constantMin) * random01;
		if (curve.mode === "Curve") return evaluateUnityCurve(curve.curveMax, time) * curve.multiplier;
		if (curve.mode === "TwoCurves") {
			const min = evaluateUnityCurve(curve.curveMin, time);
			return (min + (evaluateUnityCurve(curve.curveMax, time) - min) * random01) * curve.multiplier;
		}
		return curve.constant;
	};
	var integrateMinMaxCurve = (curve, from, to, random01) => {
		if (curve.mode === "Curve") return integrateUnityCurve(curve.curveMax, from, to) * curve.multiplier;
		if (curve.mode === "TwoCurves") {
			const min = integrateUnityCurve(curve.curveMin, from, to);
			return (min + (integrateUnityCurve(curve.curveMax, from, to) - min) * random01) * curve.multiplier;
		}
		return evaluateMinMaxCurve(curve, from, random01) * (to - from);
	};
	var evaluateKeys = (keys, time, fixed, mix) => {
		if (!keys.length) return void 0;
		if (time <= keys[0].time) return keys[0];
		if (time >= keys[keys.length - 1].time) return keys[keys.length - 1];
		const rightIndex = keys.findIndex((key) => key.time >= time);
		const left = keys[rightIndex - 1];
		const right = keys[rightIndex];
		if (fixed) return left;
		return mix(left, right, (time - left.time) / Math.max(right.time - left.time, 1e-6));
	};
	var evaluateUnityGradient = (gradient, time) => {
		time = clamp01(time);
		const fixed = gradient.mode === "Fixed";
		const color = evaluateKeys(gradient.colors, time, fixed, (left, right, t) => ({
			time,
			color: {
				r: left.color.r + (right.color.r - left.color.r) * t,
				g: left.color.g + (right.color.g - left.color.g) * t,
				b: left.color.b + (right.color.b - left.color.b) * t,
				a: left.color.a + (right.color.a - left.color.a) * t
			}
		}))?.color ?? {
			r: 1,
			g: 1,
			b: 1,
			a: 1
		};
		const alpha = evaluateKeys(gradient.alphas, time, fixed, (left, right, t) => ({
			time,
			alpha: left.alpha + (right.alpha - left.alpha) * t
		}))?.alpha ?? 1;
		return {
			r: color.r,
			g: color.g,
			b: color.b,
			a: alpha
		};
	};
	var mixColor = (a, b, t) => ({
		r: a.r + (b.r - a.r) * t,
		g: a.g + (b.g - a.g) * t,
		b: a.b + (b.b - a.b) * t,
		a: a.a + (b.a - a.a) * t
	});
	var evaluateMinMaxGradient = (gradient, time, random01) => {
		if (gradient.mode === "TwoColors") return mixColor(gradient.colorMin, gradient.colorMax, random01);
		if (gradient.mode === "Gradient") return evaluateUnityGradient(gradient.gradientMax, time);
		if (gradient.mode === "TwoGradients") return mixColor(evaluateUnityGradient(gradient.gradientMin, time), evaluateUnityGradient(gradient.gradientMax, time), random01);
		if (gradient.mode === "RandomColor") return evaluateUnityGradient(gradient.gradientMax, random01);
		return gradient.color;
	};
	var multiplyColor = (a, b) => ({
		r: a.r * b.r,
		g: a.g * b.g,
		b: a.b * b.b,
		a: a.a * b.a
	});
	//#endregion
	//#region packages/touch-effect/src/unity-runtime/config.ts
	var cloneRuntimeValue = (value) => structuredClone(value);
	var freeze = (value) => {
		if (value && typeof value === "object" && !Object.isFrozen(value)) {
			Object.freeze(value);
			Object.values(value).forEach(freeze);
		}
		return value;
	};
	var unityFxSceneSnapshot = freeze(unity_scene_default);
	var createRuntimeScene = () => ({
		...unityFxSceneSnapshot,
		rootTransform: cloneRuntimeValue(unityFxSceneSnapshot.rootTransform),
		camera: cloneRuntimeValue(unityFxSceneSnapshot.camera),
		bloom: cloneRuntimeValue(unityFxSceneSnapshot.bloom),
		particles: cloneRuntimeValue(unityFxSceneSnapshot.particles),
		trail: cloneRuntimeValue(unityFxSceneSnapshot.trail)
	});
	var defaultRebuiltTouchFxConfig = {
		performance: {
			maxFps: "display",
			pixelRatioCap: 2
		},
		appearance: {
			tint: {
				r: 1,
				g: 1,
				b: 1
			},
			intensity: 1,
			opacity: 1
		},
		layerAppearance: {},
		input: {
			slideDistanceThreshold: .005,
			pointerCapture: true
		},
		scene: createRuntimeScene()
	};
	var constrainRebuiltTouchFxConfig = (config) => {
		config.performance.maxFps = config.performance.maxFps === "display" ? "display" : Math.max(1, Math.round(Number.isFinite(config.performance.maxFps) ? config.performance.maxFps : 60));
		config.performance.pixelRatioCap = Math.max(.25, Number.isFinite(config.performance.pixelRatioCap) ? config.performance.pixelRatioCap : 2);
		config.appearance.tint.r = clamp(config.appearance.tint.r, 0, 1);
		config.appearance.tint.g = clamp(config.appearance.tint.g, 0, 1);
		config.appearance.tint.b = clamp(config.appearance.tint.b, 0, 1);
		config.appearance.intensity = Math.max(0, config.appearance.intensity);
		config.appearance.opacity = clamp(config.appearance.opacity, 0, 1);
		Object.values(config.layerAppearance).forEach((appearance) => {
			appearance.tint.r = clamp(appearance.tint.r, 0, 1);
			appearance.tint.g = clamp(appearance.tint.g, 0, 1);
			appearance.tint.b = clamp(appearance.tint.b, 0, 1);
			appearance.intensity = Math.max(0, appearance.intensity);
			appearance.opacity = clamp(appearance.opacity, 0, 1);
		});
		const normalizeCurve = (curve) => {
			curve.curveMin = normalizeUnityCurve(curve.curveMin);
			curve.curveMax = normalizeUnityCurve(curve.curveMax);
		};
		const normalizeGradient = (gradient) => {
			gradient.gradientMin = normalizeUnityGradient(gradient.gradientMin);
			gradient.gradientMax = normalizeUnityGradient(gradient.gradientMax);
		};
		config.input.slideDistanceThreshold = Math.max(0, config.input.slideDistanceThreshold);
		config.scene.bloom.intensity = Math.max(0, config.scene.bloom.intensity);
		config.scene.bloom.threshold = Math.max(0, config.scene.bloom.threshold);
		config.scene.bloom.softKnee = clamp(config.scene.bloom.softKnee, 0, 1);
		config.scene.bloom.clamp = Math.max(0, config.scene.bloom.clamp);
		config.scene.bloom.diffusion = Math.round(clamp(config.scene.bloom.diffusion, 1, 10));
		config.scene.bloom.anamorphicRatio = clamp(config.scene.bloom.anamorphicRatio, -1, 1);
		config.scene.bloom.color.r = Math.max(0, config.scene.bloom.color.r);
		config.scene.bloom.color.g = Math.max(0, config.scene.bloom.color.g);
		config.scene.bloom.color.b = Math.max(0, config.scene.bloom.color.b);
		config.scene.particles.forEach((system) => {
			system.main.duration = Math.max(1e-4, system.main.duration);
			system.main.simulationSpeed = Math.max(0, system.main.simulationSpeed);
			system.main.maxParticles = Math.max(0, Math.round(system.main.maxParticles));
			system.shape.randomDirectionAmount = clamp(system.shape.randomDirectionAmount, 0, 1);
			system.shape.sphericalDirectionAmount = clamp(system.shape.sphericalDirectionAmount, 0, 1);
			system.textureSheetAnimation.tilesX = Math.max(1, Math.round(system.textureSheetAnimation.tilesX));
			system.textureSheetAnimation.tilesY = Math.max(1, Math.round(system.textureSheetAnimation.tilesY));
			system.textureSheetAnimation.cycleCount = Math.max(0, system.textureSheetAnimation.cycleCount);
			[
				system.main.startDelay,
				system.main.startLifetime,
				system.main.startSpeed,
				system.main.startSize,
				system.main.startRotation,
				system.emission.rateOverTime,
				system.emission.rateOverDistance,
				system.sizeOverLifetime.size,
				system.rotationOverLifetime.z,
				system.textureSheetAnimation.startFrame,
				system.textureSheetAnimation.frameOverTime,
				...system.customData.vectors
			].forEach(normalizeCurve);
			normalizeGradient(system.main.startColor);
			normalizeGradient(system.colorOverLifetime.color);
			system.emission.bursts.forEach((burst) => {
				burst.cycleCount = Math.max(0, Math.round(burst.cycleCount));
				burst.repeatInterval = Math.max(1e-4, burst.repeatInterval);
				burst.probability = clamp(burst.probability, 0, 1);
			});
		});
		const trail = config.scene.trail;
		trail.time = Math.max(0, trail.time);
		trail.widthMultiplier = Math.max(0, trail.widthMultiplier);
		trail.minVertexDistance = Math.max(0, trail.minVertexDistance);
		trail.numCornerVertices = Math.max(0, Math.round(trail.numCornerVertices));
		trail.numCapVertices = Math.max(0, Math.round(trail.numCapVertices));
		trail.widthCurve = normalizeUnityCurve(trail.widthCurve);
		trail.colorGradient = normalizeUnityGradient(trail.colorGradient);
		return config;
	};
	var createRebuiltTouchFxConfig = () => {
		return constrainRebuiltTouchFxConfig({
			performance: cloneRuntimeValue(defaultRebuiltTouchFxConfig.performance),
			appearance: cloneRuntimeValue(defaultRebuiltTouchFxConfig.appearance),
			layerAppearance: {},
			input: cloneRuntimeValue(defaultRebuiltTouchFxConfig.input),
			scene: createRuntimeScene()
		});
	};
	//#endregion
	//#region packages/touch-effect/src/unity-runtime/public-config.ts
	var scaleCurve = (curve, multiplier) => {
		if (curve.mode === "Curve" || curve.mode === "TwoCurves") curve.multiplier *= multiplier;
		else {
			curve.constant *= multiplier;
			curve.constantMin *= multiplier;
			curve.constantMax *= multiplier;
		}
	};
	var setConstantCurve = (curve, value) => {
		curve.mode = "Constant";
		curve.constant = value;
		curve.constantMin = value;
		curve.constantMax = value;
		curve.multiplier = 1;
	};
	var scaleTransform = (system, multiplier) => {
		system.transform.position.x *= multiplier;
		system.transform.position.y *= multiplier;
		system.transform.position.z *= multiplier;
		system.transform.scale.x *= multiplier;
		system.transform.scale.y *= multiplier;
		system.transform.scale.z *= multiplier;
	};
	var UNITY_COMPONENT_IDS = {
		dissolveRing: "MeshTri:ParticleSystem",
		core: "ring:ParticleSystem",
		clickParticles: "Ring (3):ParticleSystem",
		swipeParticles: "Ring (4):ParticleSystem",
		trail: "Trail:TrailRenderer"
	};
	var particle = (config, id) => {
		const result = config.scene.particles.find((system) => system.id === id);
		if (!result) throw new Error(`Unity FX snapshot is missing ParticleSystem ${id}`);
		return result;
	};
	var baselineParticle = (id) => {
		const result = unityFxSceneSnapshot.particles.find((system) => system.id === id);
		if (!result) throw new Error(`Unity FX snapshot is missing ParticleSystem ${id}`);
		return result;
	};
	var resetObject = (target, baseline) => {
		for (const key of Object.keys(target)) delete target[key];
		Object.assign(target, cloneRuntimeValue(baseline));
	};
	var configureClickLayer = (system, appearance, clickEnabled, scale, playbackRate) => {
		scaleTransform(system, scale);
		system.main.simulationSpeed *= playbackRate;
		system.renderer.enabled &&= clickEnabled && appearance.enabled;
		system.emission.enabled &&= clickEnabled && appearance.enabled;
	};
	var setLayerAppearance = (config, id, appearance) => {
		config.layerAppearance[id] = cloneRuntimeValue({
			tint: appearance.tint,
			intensity: appearance.intensity,
			opacity: appearance.opacity
		});
	};
	var applyTouchEffectConfig = (config, publicConfig) => {
		config.performance.maxFps = publicConfig.performance.maxFps;
		config.performance.pixelRatioCap = publicConfig.performance.pixelRatioCap;
		resetObject(config.appearance, publicConfig.appearance);
		config.input.pointerCapture = publicConfig.input.pointerCapture;
		config.input.slideDistanceThreshold = publicConfig.input.slideThreshold;
		for (const id of Object.values(UNITY_COMPONENT_IDS).slice(0, 4)) resetObject(particle(config, id), baselineParticle(id));
		resetObject(config.scene.trail, unityFxSceneSnapshot.trail);
		resetObject(config.scene.bloom, unityFxSceneSnapshot.bloom);
		config.layerAppearance = {};
		configureClickLayer(particle(config, UNITY_COMPONENT_IDS.dissolveRing), publicConfig.click.layers.dissolveRing, publicConfig.click.enabled, publicConfig.click.scale, publicConfig.click.playbackRate);
		setLayerAppearance(config, UNITY_COMPONENT_IDS.dissolveRing, publicConfig.click.layers.dissolveRing);
		configureClickLayer(particle(config, UNITY_COMPONENT_IDS.core), publicConfig.click.layers.core, publicConfig.click.enabled, publicConfig.click.scale, publicConfig.click.playbackRate);
		setLayerAppearance(config, UNITY_COMPONENT_IDS.core, publicConfig.click.layers.core);
		configureClickLayer(particle(config, UNITY_COMPONENT_IDS.clickParticles), publicConfig.click.layers.particles, publicConfig.click.enabled, publicConfig.click.scale, publicConfig.click.playbackRate);
		setLayerAppearance(config, UNITY_COMPONENT_IDS.clickParticles, publicConfig.click.layers.particles);
		const swipe = particle(config, UNITY_COMPONENT_IDS.swipeParticles);
		swipe.renderer.enabled &&= publicConfig.swipe.particles.enabled;
		swipe.emission.enabled &&= publicConfig.swipe.particles.enabled;
		swipe.shape.scale.x *= publicConfig.swipe.particles.scale;
		swipe.shape.scale.y *= publicConfig.swipe.particles.scale;
		swipe.shape.scale.z *= publicConfig.swipe.particles.scale;
		scaleCurve(swipe.main.startSize, publicConfig.swipe.particles.scale);
		scaleCurve(swipe.main.startSpeed, publicConfig.swipe.particles.speed);
		scaleCurve(swipe.main.startLifetime, publicConfig.swipe.particles.lifetime);
		setConstantCurve(swipe.emission.rateOverDistance, publicConfig.swipe.particles.density);
		setLayerAppearance(config, UNITY_COMPONENT_IDS.swipeParticles, publicConfig.swipe.particles);
		const trail = config.scene.trail;
		trail.emitting &&= publicConfig.swipe.trail.enabled;
		trail.time = publicConfig.swipe.trail.duration;
		trail.widthMultiplier = publicConfig.swipe.trail.width;
		setLayerAppearance(config, UNITY_COMPONENT_IDS.trail, publicConfig.swipe.trail);
		config.scene.bloom.enabled = publicConfig.bloom.enabled;
		config.scene.bloom.intensity = publicConfig.bloom.intensity;
		config.scene.bloom.threshold = publicConfig.bloom.threshold;
		return config;
	};
	var toRebuiltTouchFxConfig = (publicConfig) => applyTouchEffectConfig(createRebuiltTouchFxConfig(), publicConfig);
	//#endregion
	//#region node_modules/ogl/src/math/functions/Vec3Func.js
	/**
	* Calculates the length of a vec3
	*
	* @param {vec3} a vector to calculate length of
	* @returns {Number} length of a
	*/
	function length(a) {
		let x = a[0];
		let y = a[1];
		let z = a[2];
		return Math.sqrt(x * x + y * y + z * z);
	}
	/**
	* Copy the values from one vec3 to another
	*
	* @param {vec3} out the receiving vector
	* @param {vec3} a the source vector
	* @returns {vec3} out
	*/
	function copy$4(out, a) {
		out[0] = a[0];
		out[1] = a[1];
		out[2] = a[2];
		return out;
	}
	/**
	* Set the components of a vec3 to the given values
	*
	* @param {vec3} out the receiving vector
	* @param {Number} x X component
	* @param {Number} y Y component
	* @param {Number} z Z component
	* @returns {vec3} out
	*/
	function set$4(out, x, y, z) {
		out[0] = x;
		out[1] = y;
		out[2] = z;
		return out;
	}
	/**
	* Adds two vec3's
	*
	* @param {vec3} out the receiving vector
	* @param {vec3} a the first operand
	* @param {vec3} b the second operand
	* @returns {vec3} out
	*/
	function add$1(out, a, b) {
		out[0] = a[0] + b[0];
		out[1] = a[1] + b[1];
		out[2] = a[2] + b[2];
		return out;
	}
	/**
	* Subtracts vector b from vector a
	*
	* @param {vec3} out the receiving vector
	* @param {vec3} a the first operand
	* @param {vec3} b the second operand
	* @returns {vec3} out
	*/
	function subtract$1(out, a, b) {
		out[0] = a[0] - b[0];
		out[1] = a[1] - b[1];
		out[2] = a[2] - b[2];
		return out;
	}
	/**
	* Multiplies two vec3's
	*
	* @param {vec3} out the receiving vector
	* @param {vec3} a the first operand
	* @param {vec3} b the second operand
	* @returns {vec3} out
	*/
	function multiply$3(out, a, b) {
		out[0] = a[0] * b[0];
		out[1] = a[1] * b[1];
		out[2] = a[2] * b[2];
		return out;
	}
	/**
	* Divides two vec3's
	*
	* @param {vec3} out the receiving vector
	* @param {vec3} a the first operand
	* @param {vec3} b the second operand
	* @returns {vec3} out
	*/
	function divide(out, a, b) {
		out[0] = a[0] / b[0];
		out[1] = a[1] / b[1];
		out[2] = a[2] / b[2];
		return out;
	}
	/**
	* Scales a vec3 by a scalar number
	*
	* @param {vec3} out the receiving vector
	* @param {vec3} a the vector to scale
	* @param {Number} b amount to scale the vector by
	* @returns {vec3} out
	*/
	function scale$2(out, a, b) {
		out[0] = a[0] * b;
		out[1] = a[1] * b;
		out[2] = a[2] * b;
		return out;
	}
	/**
	* Calculates the euclidian distance between two vec3's
	*
	* @param {vec3} a the first operand
	* @param {vec3} b the second operand
	* @returns {Number} distance between a and b
	*/
	function distance(a, b) {
		let x = b[0] - a[0];
		let y = b[1] - a[1];
		let z = b[2] - a[2];
		return Math.sqrt(x * x + y * y + z * z);
	}
	/**
	* Calculates the squared euclidian distance between two vec3's
	*
	* @param {vec3} a the first operand
	* @param {vec3} b the second operand
	* @returns {Number} squared distance between a and b
	*/
	function squaredDistance(a, b) {
		let x = b[0] - a[0];
		let y = b[1] - a[1];
		let z = b[2] - a[2];
		return x * x + y * y + z * z;
	}
	/**
	* Calculates the squared length of a vec3
	*
	* @param {vec3} a vector to calculate squared length of
	* @returns {Number} squared length of a
	*/
	function squaredLength(a) {
		let x = a[0];
		let y = a[1];
		let z = a[2];
		return x * x + y * y + z * z;
	}
	/**
	* Negates the components of a vec3
	*
	* @param {vec3} out the receiving vector
	* @param {vec3} a vector to negate
	* @returns {vec3} out
	*/
	function negate(out, a) {
		out[0] = -a[0];
		out[1] = -a[1];
		out[2] = -a[2];
		return out;
	}
	/**
	* Returns the inverse of the components of a vec3
	*
	* @param {vec3} out the receiving vector
	* @param {vec3} a vector to invert
	* @returns {vec3} out
	*/
	function inverse(out, a) {
		out[0] = 1 / a[0];
		out[1] = 1 / a[1];
		out[2] = 1 / a[2];
		return out;
	}
	/**
	* Normalize a vec3
	*
	* @param {vec3} out the receiving vector
	* @param {vec3} a vector to normalize
	* @returns {vec3} out
	*/
	function normalize$2(out, a) {
		let x = a[0];
		let y = a[1];
		let z = a[2];
		let len = x * x + y * y + z * z;
		if (len > 0) len = 1 / Math.sqrt(len);
		out[0] = a[0] * len;
		out[1] = a[1] * len;
		out[2] = a[2] * len;
		return out;
	}
	/**
	* Calculates the dot product of two vec3's
	*
	* @param {vec3} a the first operand
	* @param {vec3} b the second operand
	* @returns {Number} dot product of a and b
	*/
	function dot$2(a, b) {
		return a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
	}
	/**
	* Computes the cross product of two vec3's
	*
	* @param {vec3} out the receiving vector
	* @param {vec3} a the first operand
	* @param {vec3} b the second operand
	* @returns {vec3} out
	*/
	function cross(out, a, b) {
		let ax = a[0], ay = a[1], az = a[2];
		let bx = b[0], by = b[1], bz = b[2];
		out[0] = ay * bz - az * by;
		out[1] = az * bx - ax * bz;
		out[2] = ax * by - ay * bx;
		return out;
	}
	/**
	* Performs a linear interpolation between two vec3's
	*
	* @param {vec3} out the receiving vector
	* @param {vec3} a the first operand
	* @param {vec3} b the second operand
	* @param {Number} t interpolation amount between the two inputs
	* @returns {vec3} out
	*/
	function lerp(out, a, b, t) {
		let ax = a[0];
		let ay = a[1];
		let az = a[2];
		out[0] = ax + t * (b[0] - ax);
		out[1] = ay + t * (b[1] - ay);
		out[2] = az + t * (b[2] - az);
		return out;
	}
	/**
	* Performs a frame rate independant, linear interpolation between two vec3's
	*
	* @param {vec3} out the receiving vector
	* @param {vec3} a the first operand
	* @param {vec3} b the second operand
	* @param {Number} decay decay constant for interpolation. useful range between 1 and 25, from slow to fast.
	* @param {Number} dt delta time
	* @returns {vec3} out
	*/
	function smoothLerp(out, a, b, decay, dt) {
		const exp = Math.exp(-decay * dt);
		let ax = a[0];
		let ay = a[1];
		let az = a[2];
		out[0] = b[0] + (ax - b[0]) * exp;
		out[1] = b[1] + (ay - b[1]) * exp;
		out[2] = b[2] + (az - b[2]) * exp;
		return out;
	}
	/**
	* Transforms the vec3 with a mat4.
	* 4th vector component is implicitly '1'
	*
	* @param {vec3} out the receiving vector
	* @param {vec3} a the vector to transform
	* @param {mat4} m matrix to transform with
	* @returns {vec3} out
	*/
	function transformMat4(out, a, m) {
		let x = a[0], y = a[1], z = a[2];
		let w = m[3] * x + m[7] * y + m[11] * z + m[15];
		w = w || 1;
		out[0] = (m[0] * x + m[4] * y + m[8] * z + m[12]) / w;
		out[1] = (m[1] * x + m[5] * y + m[9] * z + m[13]) / w;
		out[2] = (m[2] * x + m[6] * y + m[10] * z + m[14]) / w;
		return out;
	}
	/**
	* Same as above but doesn't apply translation.
	* Useful for rays.
	*/
	function scaleRotateMat4(out, a, m) {
		let x = a[0], y = a[1], z = a[2];
		let w = m[3] * x + m[7] * y + m[11] * z + m[15];
		w = w || 1;
		out[0] = (m[0] * x + m[4] * y + m[8] * z) / w;
		out[1] = (m[1] * x + m[5] * y + m[9] * z) / w;
		out[2] = (m[2] * x + m[6] * y + m[10] * z) / w;
		return out;
	}
	/**
	* Transforms the vec3 with a mat3.
	*
	* @param {vec3} out the receiving vector
	* @param {vec3} a the vector to transform
	* @param {mat3} m the 3x3 matrix to transform with
	* @returns {vec3} out
	*/
	function transformMat3(out, a, m) {
		let x = a[0], y = a[1], z = a[2];
		out[0] = x * m[0] + y * m[3] + z * m[6];
		out[1] = x * m[1] + y * m[4] + z * m[7];
		out[2] = x * m[2] + y * m[5] + z * m[8];
		return out;
	}
	/**
	* Transforms the vec3 with a quat
	*
	* @param {vec3} out the receiving vector
	* @param {vec3} a the vector to transform
	* @param {quat} q quaternion to transform with
	* @returns {vec3} out
	*/
	function transformQuat(out, a, q) {
		let x = a[0], y = a[1], z = a[2];
		let qx = q[0], qy = q[1], qz = q[2], qw = q[3];
		let uvx = qy * z - qz * y;
		let uvy = qz * x - qx * z;
		let uvz = qx * y - qy * x;
		let uuvx = qy * uvz - qz * uvy;
		let uuvy = qz * uvx - qx * uvz;
		let uuvz = qx * uvy - qy * uvx;
		let w2 = qw * 2;
		uvx *= w2;
		uvy *= w2;
		uvz *= w2;
		uuvx *= 2;
		uuvy *= 2;
		uuvz *= 2;
		out[0] = x + uvx + uuvx;
		out[1] = y + uvy + uuvy;
		out[2] = z + uvz + uuvz;
		return out;
	}
	/**
	* Get the angle between two 3D vectors
	* @param {vec3} a The first operand
	* @param {vec3} b The second operand
	* @returns {Number} The angle in radians
	*/
	var angle = (function() {
		const tempA = [
			0,
			0,
			0
		];
		const tempB = [
			0,
			0,
			0
		];
		return function(a, b) {
			copy$4(tempA, a);
			copy$4(tempB, b);
			normalize$2(tempA, tempA);
			normalize$2(tempB, tempB);
			let cosine = dot$2(tempA, tempB);
			if (cosine > 1) return 0;
			else if (cosine < -1) return Math.PI;
			else return Math.acos(cosine);
		};
	})();
	/**
	* Returns whether or not the vectors have exactly the same elements in the same position (when compared with ===)
	*
	* @param {vec3} a The first vector.
	* @param {vec3} b The second vector.
	* @returns {Boolean} True if the vectors are equal, false otherwise.
	*/
	function exactEquals(a, b) {
		return a[0] === b[0] && a[1] === b[1] && a[2] === b[2];
	}
	//#endregion
	//#region node_modules/ogl/src/math/Vec3.js
	var Vec3 = class Vec3 extends Array {
		constructor(x = 0, y = x, z = x) {
			super(x, y, z);
			return this;
		}
		get x() {
			return this[0];
		}
		get y() {
			return this[1];
		}
		get z() {
			return this[2];
		}
		set x(v) {
			this[0] = v;
		}
		set y(v) {
			this[1] = v;
		}
		set z(v) {
			this[2] = v;
		}
		set(x, y = x, z = x) {
			if (x.length) return this.copy(x);
			set$4(this, x, y, z);
			return this;
		}
		copy(v) {
			copy$4(this, v);
			return this;
		}
		add(va, vb) {
			if (vb) add$1(this, va, vb);
			else add$1(this, this, va);
			return this;
		}
		sub(va, vb) {
			if (vb) subtract$1(this, va, vb);
			else subtract$1(this, this, va);
			return this;
		}
		multiply(v) {
			if (v.length) multiply$3(this, this, v);
			else scale$2(this, this, v);
			return this;
		}
		divide(v) {
			if (v.length) divide(this, this, v);
			else scale$2(this, this, 1 / v);
			return this;
		}
		inverse(v = this) {
			inverse(this, v);
			return this;
		}
		len() {
			return length(this);
		}
		distance(v) {
			if (v) return distance(this, v);
			else return length(this);
		}
		squaredLen() {
			return squaredLength(this);
		}
		squaredDistance(v) {
			if (v) return squaredDistance(this, v);
			else return squaredLength(this);
		}
		negate(v = this) {
			negate(this, v);
			return this;
		}
		cross(va, vb) {
			if (vb) cross(this, va, vb);
			else cross(this, this, va);
			return this;
		}
		scale(v) {
			scale$2(this, this, v);
			return this;
		}
		normalize() {
			normalize$2(this, this);
			return this;
		}
		dot(v) {
			return dot$2(this, v);
		}
		equals(v) {
			return exactEquals(this, v);
		}
		applyMatrix3(mat3) {
			transformMat3(this, this, mat3);
			return this;
		}
		applyMatrix4(mat4) {
			transformMat4(this, this, mat4);
			return this;
		}
		scaleRotateMatrix4(mat4) {
			scaleRotateMat4(this, this, mat4);
			return this;
		}
		applyQuaternion(q) {
			transformQuat(this, this, q);
			return this;
		}
		angle(v) {
			return angle(this, v);
		}
		lerp(v, t) {
			lerp(this, this, v, t);
			return this;
		}
		smoothLerp(v, decay, dt) {
			smoothLerp(this, this, v, decay, dt);
			return this;
		}
		clone() {
			return new Vec3(this[0], this[1], this[2]);
		}
		fromArray(a, o = 0) {
			this[0] = a[o];
			this[1] = a[o + 1];
			this[2] = a[o + 2];
			return this;
		}
		toArray(a = [], o = 0) {
			a[o] = this[0];
			a[o + 1] = this[1];
			a[o + 2] = this[2];
			return a;
		}
		transformDirection(mat4) {
			const x = this[0];
			const y = this[1];
			const z = this[2];
			this[0] = mat4[0] * x + mat4[4] * y + mat4[8] * z;
			this[1] = mat4[1] * x + mat4[5] * y + mat4[9] * z;
			this[2] = mat4[2] * x + mat4[6] * y + mat4[10] * z;
			return this.normalize();
		}
	};
	//#endregion
	//#region node_modules/ogl/src/core/Geometry.js
	var tempVec3$1 = /* @__PURE__ */ new Vec3();
	var ID$4 = 1;
	var ATTR_ID = 1;
	var isBoundsWarned = false;
	var Geometry = class {
		constructor(gl, attributes = {}) {
			if (!gl.canvas) console.error("gl not passed as first argument to Geometry");
			this.gl = gl;
			this.attributes = attributes;
			this.id = ID$4++;
			this.VAOs = {};
			this.drawRange = {
				start: 0,
				count: 0
			};
			this.instancedCount = 0;
			this.gl.renderer.bindVertexArray(null);
			this.gl.renderer.currentGeometry = null;
			this.glState = this.gl.renderer.state;
			for (let key in attributes) this.addAttribute(key, attributes[key]);
		}
		addAttribute(key, attr) {
			this.attributes[key] = attr;
			attr.id = ATTR_ID++;
			attr.size = attr.size || 1;
			attr.type = attr.type || (attr.data.constructor === Float32Array ? this.gl.FLOAT : attr.data.constructor === Uint16Array ? this.gl.UNSIGNED_SHORT : this.gl.UNSIGNED_INT);
			attr.target = key === "index" ? this.gl.ELEMENT_ARRAY_BUFFER : this.gl.ARRAY_BUFFER;
			attr.normalized = attr.normalized || false;
			attr.stride = attr.stride || 0;
			attr.offset = attr.offset || 0;
			attr.count = attr.count || (attr.stride ? attr.data.byteLength / attr.stride : attr.data.length / attr.size);
			attr.divisor = attr.instanced || 0;
			attr.needsUpdate = false;
			attr.usage = attr.usage || this.gl.STATIC_DRAW;
			if (!attr.buffer) this.updateAttribute(attr);
			if (attr.divisor) {
				this.isInstanced = true;
				if (this.instancedCount && this.instancedCount !== attr.count * attr.divisor) {
					console.warn("geometry has multiple instanced buffers of different length");
					return this.instancedCount = Math.min(this.instancedCount, attr.count * attr.divisor);
				}
				this.instancedCount = attr.count * attr.divisor;
			} else if (key === "index") this.drawRange.count = attr.count;
			else if (!this.attributes.index) this.drawRange.count = Math.max(this.drawRange.count, attr.count);
		}
		updateAttribute(attr) {
			const isNewBuffer = !attr.buffer;
			if (isNewBuffer) attr.buffer = this.gl.createBuffer();
			if (this.glState.boundBuffer !== attr.buffer) {
				this.gl.bindBuffer(attr.target, attr.buffer);
				this.glState.boundBuffer = attr.buffer;
			}
			if (isNewBuffer) this.gl.bufferData(attr.target, attr.data, attr.usage);
			else this.gl.bufferSubData(attr.target, 0, attr.data);
			attr.needsUpdate = false;
		}
		setIndex(value) {
			this.addAttribute("index", value);
		}
		setDrawRange(start, count) {
			this.drawRange.start = start;
			this.drawRange.count = count;
		}
		setInstancedCount(value) {
			this.instancedCount = value;
		}
		createVAO(program) {
			this.VAOs[program.attributeOrder] = this.gl.renderer.createVertexArray();
			this.gl.renderer.bindVertexArray(this.VAOs[program.attributeOrder]);
			this.bindAttributes(program);
		}
		bindAttributes(program) {
			program.attributeLocations.forEach((location, { name, type }) => {
				if (!this.attributes[name]) {
					console.warn(`active attribute ${name} not being supplied`);
					return;
				}
				const attr = this.attributes[name];
				this.gl.bindBuffer(attr.target, attr.buffer);
				this.glState.boundBuffer = attr.buffer;
				let numLoc = 1;
				if (type === 35674) numLoc = 2;
				if (type === 35675) numLoc = 3;
				if (type === 35676) numLoc = 4;
				const size = attr.size / numLoc;
				const stride = numLoc === 1 ? 0 : numLoc * numLoc * 4;
				const offset = numLoc === 1 ? 0 : numLoc * 4;
				for (let i = 0; i < numLoc; i++) {
					this.gl.vertexAttribPointer(location + i, size, attr.type, attr.normalized, attr.stride + stride, attr.offset + i * offset);
					this.gl.enableVertexAttribArray(location + i);
					this.gl.renderer.vertexAttribDivisor(location + i, attr.divisor);
				}
			});
			if (this.attributes.index) this.gl.bindBuffer(this.gl.ELEMENT_ARRAY_BUFFER, this.attributes.index.buffer);
		}
		draw({ program, mode = this.gl.TRIANGLES }) {
			if (this.gl.renderer.currentGeometry !== `${this.id}_${program.attributeOrder}`) {
				if (!this.VAOs[program.attributeOrder]) this.createVAO(program);
				this.gl.renderer.bindVertexArray(this.VAOs[program.attributeOrder]);
				this.gl.renderer.currentGeometry = `${this.id}_${program.attributeOrder}`;
			}
			program.attributeLocations.forEach((location, { name }) => {
				const attr = this.attributes[name];
				if (attr.needsUpdate) this.updateAttribute(attr);
			});
			let indexBytesPerElement = 2;
			if (this.attributes.index?.type === this.gl.UNSIGNED_INT) indexBytesPerElement = 4;
			if (this.isInstanced) {
				if (this.attributes.index) this.gl.renderer.drawElementsInstanced(mode, this.drawRange.count, this.attributes.index.type, this.attributes.index.offset + this.drawRange.start * indexBytesPerElement, this.instancedCount);
				else this.gl.renderer.drawArraysInstanced(mode, this.drawRange.start, this.drawRange.count, this.instancedCount);
			} else if (this.attributes.index) this.gl.drawElements(mode, this.drawRange.count, this.attributes.index.type, this.attributes.index.offset + this.drawRange.start * indexBytesPerElement);
			else this.gl.drawArrays(mode, this.drawRange.start, this.drawRange.count);
		}
		getPosition() {
			const attr = this.attributes.position;
			if (attr.data) return attr;
			if (isBoundsWarned) return;
			console.warn("No position buffer data found to compute bounds");
			return isBoundsWarned = true;
		}
		computeBoundingBox(attr) {
			if (!attr) attr = this.getPosition();
			const array = attr.data;
			const stride = attr.size;
			if (!this.bounds) this.bounds = {
				min: new Vec3(),
				max: new Vec3(),
				center: new Vec3(),
				scale: new Vec3(),
				radius: Infinity
			};
			const min = this.bounds.min;
			const max = this.bounds.max;
			const center = this.bounds.center;
			const scale = this.bounds.scale;
			min.set(Infinity);
			max.set(-Infinity);
			for (let i = 0, l = array.length; i < l; i += stride) {
				const x = array[i];
				const y = array[i + 1];
				const z = array[i + 2];
				min.x = Math.min(x, min.x);
				min.y = Math.min(y, min.y);
				min.z = Math.min(z, min.z);
				max.x = Math.max(x, max.x);
				max.y = Math.max(y, max.y);
				max.z = Math.max(z, max.z);
			}
			scale.sub(max, min);
			center.add(min, max).divide(2);
		}
		computeBoundingSphere(attr) {
			if (!attr) attr = this.getPosition();
			const array = attr.data;
			const stride = attr.size;
			if (!this.bounds) this.computeBoundingBox(attr);
			let maxRadiusSq = 0;
			for (let i = 0, l = array.length; i < l; i += stride) {
				tempVec3$1.fromArray(array, i);
				maxRadiusSq = Math.max(maxRadiusSq, this.bounds.center.squaredDistance(tempVec3$1));
			}
			this.bounds.radius = Math.sqrt(maxRadiusSq);
		}
		remove() {
			for (let key in this.VAOs) {
				this.gl.renderer.deleteVertexArray(this.VAOs[key]);
				delete this.VAOs[key];
			}
			for (let key in this.attributes) {
				this.gl.deleteBuffer(this.attributes[key].buffer);
				delete this.attributes[key];
			}
		}
	};
	//#endregion
	//#region node_modules/ogl/src/core/Program.js
	var ID$3 = 1;
	var arrayCacheF32 = {};
	var Program = class {
		constructor(gl, { vertex, fragment, uniforms = {}, transparent = false, cullFace = gl.BACK, frontFace = gl.CCW, depthTest = true, depthWrite = true, depthFunc = gl.LEQUAL } = {}) {
			if (!gl.canvas) console.error("gl not passed as first argument to Program");
			this.gl = gl;
			this.uniforms = uniforms;
			this.id = ID$3++;
			if (!vertex) console.warn("vertex shader not supplied");
			if (!fragment) console.warn("fragment shader not supplied");
			this.transparent = transparent;
			this.cullFace = cullFace;
			this.frontFace = frontFace;
			this.depthTest = depthTest;
			this.depthWrite = depthWrite;
			this.depthFunc = depthFunc;
			this.blendFunc = {};
			this.blendEquation = {};
			this.stencilFunc = {};
			this.stencilOp = {};
			if (this.transparent && !this.blendFunc.src) {
				if (this.gl.renderer.premultipliedAlpha) this.setBlendFunc(this.gl.ONE, this.gl.ONE_MINUS_SRC_ALPHA);
				else this.setBlendFunc(this.gl.SRC_ALPHA, this.gl.ONE_MINUS_SRC_ALPHA);
			}
			this.vertexShader = gl.createShader(gl.VERTEX_SHADER);
			this.fragmentShader = gl.createShader(gl.FRAGMENT_SHADER);
			this.program = gl.createProgram();
			gl.attachShader(this.program, this.vertexShader);
			gl.attachShader(this.program, this.fragmentShader);
			this.setShaders({
				vertex,
				fragment
			});
		}
		setShaders({ vertex, fragment }) {
			if (vertex) {
				this.gl.shaderSource(this.vertexShader, vertex);
				this.gl.compileShader(this.vertexShader);
				if (this.gl.getShaderInfoLog(this.vertexShader) !== "") console.warn(`${this.gl.getShaderInfoLog(this.vertexShader)}\nVertex Shader\n${addLineNumbers(vertex)}`);
			}
			if (fragment) {
				this.gl.shaderSource(this.fragmentShader, fragment);
				this.gl.compileShader(this.fragmentShader);
				if (this.gl.getShaderInfoLog(this.fragmentShader) !== "") console.warn(`${this.gl.getShaderInfoLog(this.fragmentShader)}\nFragment Shader\n${addLineNumbers(fragment)}`);
			}
			this.gl.linkProgram(this.program);
			if (!this.gl.getProgramParameter(this.program, this.gl.LINK_STATUS)) return console.warn(this.gl.getProgramInfoLog(this.program));
			this.uniformLocations = /* @__PURE__ */ new Map();
			let numUniforms = this.gl.getProgramParameter(this.program, this.gl.ACTIVE_UNIFORMS);
			for (let uIndex = 0; uIndex < numUniforms; uIndex++) {
				let uniform = this.gl.getActiveUniform(this.program, uIndex);
				this.uniformLocations.set(uniform, this.gl.getUniformLocation(this.program, uniform.name));
				const split = uniform.name.match(/(\w+)/g);
				uniform.uniformName = split[0];
				uniform.nameComponents = split.slice(1);
			}
			this.attributeLocations = /* @__PURE__ */ new Map();
			const locations = [];
			const numAttribs = this.gl.getProgramParameter(this.program, this.gl.ACTIVE_ATTRIBUTES);
			for (let aIndex = 0; aIndex < numAttribs; aIndex++) {
				const attribute = this.gl.getActiveAttrib(this.program, aIndex);
				const location = this.gl.getAttribLocation(this.program, attribute.name);
				if (location === -1) continue;
				locations[location] = attribute.name;
				this.attributeLocations.set(attribute, location);
			}
			this.attributeOrder = locations.join("");
		}
		setBlendFunc(src, dst, srcAlpha, dstAlpha) {
			this.blendFunc.src = src;
			this.blendFunc.dst = dst;
			this.blendFunc.srcAlpha = srcAlpha;
			this.blendFunc.dstAlpha = dstAlpha;
			if (src) this.transparent = true;
		}
		setBlendEquation(modeRGB, modeAlpha) {
			this.blendEquation.modeRGB = modeRGB;
			this.blendEquation.modeAlpha = modeAlpha;
		}
		setStencilFunc(func, ref, mask) {
			this.stencilRef = ref;
			this.stencilFunc.func = func;
			this.stencilFunc.ref = ref;
			this.stencilFunc.mask = mask;
		}
		setStencilOp(stencilFail, depthFail, depthPass) {
			this.stencilOp.stencilFail = stencilFail;
			this.stencilOp.depthFail = depthFail;
			this.stencilOp.depthPass = depthPass;
		}
		applyState() {
			if (this.depthTest) this.gl.renderer.enable(this.gl.DEPTH_TEST);
			else this.gl.renderer.disable(this.gl.DEPTH_TEST);
			if (this.cullFace) this.gl.renderer.enable(this.gl.CULL_FACE);
			else this.gl.renderer.disable(this.gl.CULL_FACE);
			if (this.blendFunc.src) this.gl.renderer.enable(this.gl.BLEND);
			else this.gl.renderer.disable(this.gl.BLEND);
			if (this.cullFace) this.gl.renderer.setCullFace(this.cullFace);
			this.gl.renderer.setFrontFace(this.frontFace);
			this.gl.renderer.setDepthMask(this.depthWrite);
			this.gl.renderer.setDepthFunc(this.depthFunc);
			if (this.blendFunc.src) this.gl.renderer.setBlendFunc(this.blendFunc.src, this.blendFunc.dst, this.blendFunc.srcAlpha, this.blendFunc.dstAlpha);
			this.gl.renderer.setBlendEquation(this.blendEquation.modeRGB, this.blendEquation.modeAlpha);
			if (this.stencilFunc.func || this.stencilOp.stencilFail) this.gl.renderer.enable(this.gl.STENCIL_TEST);
			else this.gl.renderer.disable(this.gl.STENCIL_TEST);
			this.gl.renderer.setStencilFunc(this.stencilFunc.func, this.stencilFunc.ref, this.stencilFunc.mask);
			this.gl.renderer.setStencilOp(this.stencilOp.stencilFail, this.stencilOp.depthFail, this.stencilOp.depthPass);
		}
		use({ flipFaces = false } = {}) {
			let textureUnit = -1;
			if (!(this.gl.renderer.state.currentProgram === this.id)) {
				this.gl.useProgram(this.program);
				this.gl.renderer.state.currentProgram = this.id;
			}
			this.uniformLocations.forEach((location, activeUniform) => {
				let uniform = this.uniforms[activeUniform.uniformName];
				for (const component of activeUniform.nameComponents) {
					if (!uniform) break;
					if (component in uniform) uniform = uniform[component];
					else if (Array.isArray(uniform.value)) break;
					else {
						uniform = void 0;
						break;
					}
				}
				if (!uniform) return warn(`Active uniform ${activeUniform.name} has not been supplied`);
				if (uniform && uniform.value === void 0) return warn(`${activeUniform.name} uniform is missing a value parameter`);
				if (uniform.value.texture) {
					textureUnit = textureUnit + 1;
					uniform.value.update(textureUnit);
					return setUniform(this.gl, activeUniform.type, location, textureUnit);
				}
				if (uniform.value.length && uniform.value[0].texture) {
					const textureUnits = [];
					uniform.value.forEach((value) => {
						textureUnit = textureUnit + 1;
						value.update(textureUnit);
						textureUnits.push(textureUnit);
					});
					return setUniform(this.gl, activeUniform.type, location, textureUnits);
				}
				setUniform(this.gl, activeUniform.type, location, uniform.value);
			});
			this.applyState();
			if (flipFaces) this.gl.renderer.setFrontFace(this.frontFace === this.gl.CCW ? this.gl.CW : this.gl.CCW);
		}
		remove() {
			this.gl.deleteProgram(this.program);
		}
	};
	function setUniform(gl, type, location, value) {
		value = value.length ? flatten(value) : value;
		const setValue = gl.renderer.state.uniformLocations.get(location);
		if (value.length) {
			if (setValue === void 0 || setValue.length !== value.length) gl.renderer.state.uniformLocations.set(location, value.slice(0));
			else {
				if (arraysEqual(setValue, value)) return;
				setValue.set ? setValue.set(value) : setArray(setValue, value);
				gl.renderer.state.uniformLocations.set(location, setValue);
			}
		} else {
			if (setValue === value) return;
			gl.renderer.state.uniformLocations.set(location, value);
		}
		switch (type) {
			case 5126: return value.length ? gl.uniform1fv(location, value) : gl.uniform1f(location, value);
			case 35664: return gl.uniform2fv(location, value);
			case 35665: return gl.uniform3fv(location, value);
			case 35666: return gl.uniform4fv(location, value);
			case 35670:
			case 5124:
			case 35678:
			case 36306:
			case 35680:
			case 36289: return value.length ? gl.uniform1iv(location, value) : gl.uniform1i(location, value);
			case 35671:
			case 35667: return gl.uniform2iv(location, value);
			case 35672:
			case 35668: return gl.uniform3iv(location, value);
			case 35673:
			case 35669: return gl.uniform4iv(location, value);
			case 35674: return gl.uniformMatrix2fv(location, false, value);
			case 35675: return gl.uniformMatrix3fv(location, false, value);
			case 35676: return gl.uniformMatrix4fv(location, false, value);
		}
	}
	function addLineNumbers(string) {
		let lines = string.split("\n");
		for (let i = 0; i < lines.length; i++) lines[i] = i + 1 + ": " + lines[i];
		return lines.join("\n");
	}
	function flatten(a) {
		const arrayLen = a.length;
		const valueLen = a[0].length;
		if (valueLen === void 0) return a;
		const length = arrayLen * valueLen;
		let value = arrayCacheF32[length];
		if (!value) arrayCacheF32[length] = value = new Float32Array(length);
		for (let i = 0; i < arrayLen; i++) value.set(a[i], i * valueLen);
		return value;
	}
	function arraysEqual(a, b) {
		if (a.length !== b.length) return false;
		for (let i = 0, l = a.length; i < l; i++) if (a[i] !== b[i]) return false;
		return true;
	}
	function setArray(a, b) {
		for (let i = 0, l = a.length; i < l; i++) a[i] = b[i];
	}
	var warnCount = 0;
	function warn(message) {
		if (warnCount > 100) return;
		console.warn(message);
		warnCount++;
		if (warnCount > 100) console.warn("More than 100 program warnings - stopping logs.");
	}
	//#endregion
	//#region node_modules/ogl/src/core/Renderer.js
	var tempVec3 = /* @__PURE__ */ new Vec3();
	var ID$2 = 1;
	var Renderer = class {
		constructor({ canvas = document.createElement("canvas"), width = 300, height = 150, dpr = 1, alpha = false, depth = true, stencil = false, antialias = false, premultipliedAlpha = false, preserveDrawingBuffer = false, powerPreference = "default", autoClear = true, webgl = 2 } = {}) {
			const attributes = {
				alpha,
				depth,
				stencil,
				antialias,
				premultipliedAlpha,
				preserveDrawingBuffer,
				powerPreference
			};
			this.dpr = dpr;
			this.alpha = alpha;
			this.color = true;
			this.depth = depth;
			this.stencil = stencil;
			this.premultipliedAlpha = premultipliedAlpha;
			this.autoClear = autoClear;
			this.id = ID$2++;
			if (webgl === 2) this.gl = canvas.getContext("webgl2", attributes);
			this.isWebgl2 = !!this.gl;
			if (!this.gl) this.gl = canvas.getContext("webgl", attributes);
			if (!this.gl) console.error("unable to create webgl context");
			this.gl.renderer = this;
			this.setSize(width, height);
			this.state = {};
			this.state.blendFunc = {
				src: this.gl.ONE,
				dst: this.gl.ZERO
			};
			this.state.blendEquation = { modeRGB: this.gl.FUNC_ADD };
			this.state.cullFace = false;
			this.state.frontFace = this.gl.CCW;
			this.state.depthMask = true;
			this.state.depthFunc = this.gl.LEQUAL;
			this.state.premultiplyAlpha = false;
			this.state.flipY = false;
			this.state.unpackAlignment = 4;
			this.state.framebuffer = null;
			this.state.viewport = {
				x: 0,
				y: 0,
				width: null,
				height: null
			};
			this.state.textureUnits = [];
			this.state.activeTextureUnit = 0;
			this.state.boundBuffer = null;
			this.state.uniformLocations = /* @__PURE__ */ new Map();
			this.state.currentProgram = null;
			this.extensions = {};
			if (this.isWebgl2) {
				this.getExtension("EXT_color_buffer_float");
				this.getExtension("OES_texture_float_linear");
			} else {
				this.getExtension("OES_texture_float");
				this.getExtension("OES_texture_float_linear");
				this.getExtension("OES_texture_half_float");
				this.getExtension("OES_texture_half_float_linear");
				this.getExtension("OES_element_index_uint");
				this.getExtension("OES_standard_derivatives");
				this.getExtension("EXT_sRGB");
				this.getExtension("WEBGL_depth_texture");
				this.getExtension("WEBGL_draw_buffers");
			}
			this.getExtension("WEBGL_compressed_texture_astc");
			this.getExtension("EXT_texture_compression_bptc");
			this.getExtension("WEBGL_compressed_texture_s3tc");
			this.getExtension("WEBGL_compressed_texture_etc1");
			this.getExtension("WEBGL_compressed_texture_pvrtc");
			this.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");
			this.vertexAttribDivisor = this.getExtension("ANGLE_instanced_arrays", "vertexAttribDivisor", "vertexAttribDivisorANGLE");
			this.drawArraysInstanced = this.getExtension("ANGLE_instanced_arrays", "drawArraysInstanced", "drawArraysInstancedANGLE");
			this.drawElementsInstanced = this.getExtension("ANGLE_instanced_arrays", "drawElementsInstanced", "drawElementsInstancedANGLE");
			this.createVertexArray = this.getExtension("OES_vertex_array_object", "createVertexArray", "createVertexArrayOES");
			this.bindVertexArray = this.getExtension("OES_vertex_array_object", "bindVertexArray", "bindVertexArrayOES");
			this.deleteVertexArray = this.getExtension("OES_vertex_array_object", "deleteVertexArray", "deleteVertexArrayOES");
			this.drawBuffers = this.getExtension("WEBGL_draw_buffers", "drawBuffers", "drawBuffersWEBGL");
			this.parameters = {};
			this.parameters.maxTextureUnits = this.gl.getParameter(this.gl.MAX_COMBINED_TEXTURE_IMAGE_UNITS);
			this.parameters.maxAnisotropy = this.getExtension("EXT_texture_filter_anisotropic") ? this.gl.getParameter(this.getExtension("EXT_texture_filter_anisotropic").MAX_TEXTURE_MAX_ANISOTROPY_EXT) : 0;
		}
		setSize(width, height) {
			this.width = width;
			this.height = height;
			this.gl.canvas.width = width * this.dpr;
			this.gl.canvas.height = height * this.dpr;
			if (!this.gl.canvas.style) return;
			Object.assign(this.gl.canvas.style, {
				width: width + "px",
				height: height + "px"
			});
		}
		setViewport(width, height, x = 0, y = 0) {
			if (this.state.viewport.width === width && this.state.viewport.height === height) return;
			this.state.viewport.width = width;
			this.state.viewport.height = height;
			this.state.viewport.x = x;
			this.state.viewport.y = y;
			this.gl.viewport(x, y, width, height);
		}
		setScissor(width, height, x = 0, y = 0) {
			this.gl.scissor(x, y, width, height);
		}
		enable(id) {
			if (this.state[id] === true) return;
			this.gl.enable(id);
			this.state[id] = true;
		}
		disable(id) {
			if (this.state[id] === false) return;
			this.gl.disable(id);
			this.state[id] = false;
		}
		setBlendFunc(src, dst, srcAlpha, dstAlpha) {
			if (this.state.blendFunc.src === src && this.state.blendFunc.dst === dst && this.state.blendFunc.srcAlpha === srcAlpha && this.state.blendFunc.dstAlpha === dstAlpha) return;
			this.state.blendFunc.src = src;
			this.state.blendFunc.dst = dst;
			this.state.blendFunc.srcAlpha = srcAlpha;
			this.state.blendFunc.dstAlpha = dstAlpha;
			if (srcAlpha !== void 0) this.gl.blendFuncSeparate(src, dst, srcAlpha, dstAlpha);
			else this.gl.blendFunc(src, dst);
		}
		setBlendEquation(modeRGB, modeAlpha) {
			modeRGB = modeRGB || this.gl.FUNC_ADD;
			if (this.state.blendEquation.modeRGB === modeRGB && this.state.blendEquation.modeAlpha === modeAlpha) return;
			this.state.blendEquation.modeRGB = modeRGB;
			this.state.blendEquation.modeAlpha = modeAlpha;
			if (modeAlpha !== void 0) this.gl.blendEquationSeparate(modeRGB, modeAlpha);
			else this.gl.blendEquation(modeRGB);
		}
		setCullFace(value) {
			if (this.state.cullFace === value) return;
			this.state.cullFace = value;
			this.gl.cullFace(value);
		}
		setFrontFace(value) {
			if (this.state.frontFace === value) return;
			this.state.frontFace = value;
			this.gl.frontFace(value);
		}
		setDepthMask(value) {
			if (this.state.depthMask === value) return;
			this.state.depthMask = value;
			this.gl.depthMask(value);
		}
		setDepthFunc(value) {
			if (this.state.depthFunc === value) return;
			this.state.depthFunc = value;
			this.gl.depthFunc(value);
		}
		setStencilMask(value) {
			if (this.state.stencilMask === value) return;
			this.state.stencilMask = value;
			this.gl.stencilMask(value);
		}
		setStencilFunc(func, ref, mask) {
			if (this.state.stencilFunc === func && this.state.stencilRef === ref && this.state.stencilFuncMask === mask) return;
			this.state.stencilFunc = func || this.gl.ALWAYS;
			this.state.stencilRef = ref || 0;
			this.state.stencilFuncMask = mask || 0;
			this.gl.stencilFunc(func || this.gl.ALWAYS, ref || 0, mask || 0);
		}
		setStencilOp(stencilFail, depthFail, depthPass) {
			if (this.state.stencilFail === stencilFail && this.state.stencilDepthFail === depthFail && this.state.stencilDepthPass === depthPass) return;
			this.state.stencilFail = stencilFail;
			this.state.stencilDepthFail = depthFail;
			this.state.stencilDepthPass = depthPass;
			this.gl.stencilOp(stencilFail, depthFail, depthPass);
		}
		activeTexture(value) {
			if (this.state.activeTextureUnit === value) return;
			this.state.activeTextureUnit = value;
			this.gl.activeTexture(this.gl.TEXTURE0 + value);
		}
		bindFramebuffer({ target = this.gl.FRAMEBUFFER, buffer = null } = {}) {
			if (this.state.framebuffer === buffer) return;
			this.state.framebuffer = buffer;
			this.gl.bindFramebuffer(target, buffer);
		}
		getExtension(extension, webgl2Func, extFunc) {
			if (webgl2Func && this.gl[webgl2Func]) return this.gl[webgl2Func].bind(this.gl);
			if (!this.extensions[extension]) this.extensions[extension] = this.gl.getExtension(extension);
			if (!webgl2Func) return this.extensions[extension];
			if (!this.extensions[extension]) return null;
			return this.extensions[extension][extFunc].bind(this.extensions[extension]);
		}
		sortOpaque(a, b) {
			if (a.renderOrder !== b.renderOrder) return a.renderOrder - b.renderOrder;
			else if (a.program.id !== b.program.id) return a.program.id - b.program.id;
			else if (a.zDepth !== b.zDepth) return a.zDepth - b.zDepth;
			else return b.id - a.id;
		}
		sortTransparent(a, b) {
			if (a.renderOrder !== b.renderOrder) return a.renderOrder - b.renderOrder;
			if (a.zDepth !== b.zDepth) return b.zDepth - a.zDepth;
			else return b.id - a.id;
		}
		sortUI(a, b) {
			if (a.renderOrder !== b.renderOrder) return a.renderOrder - b.renderOrder;
			else if (a.program.id !== b.program.id) return a.program.id - b.program.id;
			else return b.id - a.id;
		}
		getRenderList({ scene, camera, frustumCull, sort }) {
			let renderList = [];
			if (camera && frustumCull) camera.updateFrustum();
			scene.traverse((node) => {
				if (!node.visible) return true;
				if (!node.draw) return;
				if (frustumCull && node.frustumCulled && camera) {
					if (!camera.frustumIntersectsMesh(node)) return;
				}
				renderList.push(node);
			});
			if (sort) {
				const opaque = [];
				const transparent = [];
				const ui = [];
				renderList.forEach((node) => {
					if (!node.program.transparent) opaque.push(node);
					else if (node.program.depthTest) transparent.push(node);
					else ui.push(node);
					node.zDepth = 0;
					if (node.renderOrder !== 0 || !node.program.depthTest || !camera) return;
					node.worldMatrix.getTranslation(tempVec3);
					tempVec3.applyMatrix4(camera.projectionViewMatrix);
					node.zDepth = tempVec3.z;
				});
				opaque.sort(this.sortOpaque);
				transparent.sort(this.sortTransparent);
				ui.sort(this.sortUI);
				renderList = opaque.concat(transparent, ui);
			}
			return renderList;
		}
		render({ scene, camera, target = null, update = true, sort = true, frustumCull = true, clear }) {
			if (target === null) {
				this.bindFramebuffer();
				this.setViewport(this.width * this.dpr, this.height * this.dpr);
			} else {
				this.bindFramebuffer(target);
				this.setViewport(target.width, target.height);
			}
			if (clear || this.autoClear && clear !== false) {
				if (this.depth && (!target || target.depth)) {
					this.enable(this.gl.DEPTH_TEST);
					this.setDepthMask(true);
				}
				if (this.stencil || !target || target.stencil) {
					this.enable(this.gl.STENCIL_TEST);
					this.setStencilMask(255);
				}
				this.gl.clear((this.color ? this.gl.COLOR_BUFFER_BIT : 0) | (this.depth ? this.gl.DEPTH_BUFFER_BIT : 0) | (this.stencil ? this.gl.STENCIL_BUFFER_BIT : 0));
			}
			if (update) scene.updateMatrixWorld();
			if (camera) camera.updateMatrixWorld();
			this.getRenderList({
				scene,
				camera,
				frustumCull,
				sort
			}).forEach((node) => {
				node.draw({ camera });
			});
		}
	};
	//#endregion
	//#region node_modules/ogl/src/math/functions/Vec4Func.js
	/**
	* Copy the values from one vec4 to another
	*
	* @param {vec4} out the receiving vector
	* @param {vec4} a the source vector
	* @returns {vec4} out
	*/
	function copy$3(out, a) {
		out[0] = a[0];
		out[1] = a[1];
		out[2] = a[2];
		out[3] = a[3];
		return out;
	}
	/**
	* Set the components of a vec4 to the given values
	*
	* @param {vec4} out the receiving vector
	* @param {Number} x X component
	* @param {Number} y Y component
	* @param {Number} z Z component
	* @param {Number} w W component
	* @returns {vec4} out
	*/
	function set$3(out, x, y, z, w) {
		out[0] = x;
		out[1] = y;
		out[2] = z;
		out[3] = w;
		return out;
	}
	/**
	* Normalize a vec4
	*
	* @param {vec4} out the receiving vector
	* @param {vec4} a vector to normalize
	* @returns {vec4} out
	*/
	function normalize$1(out, a) {
		let x = a[0];
		let y = a[1];
		let z = a[2];
		let w = a[3];
		let len = x * x + y * y + z * z + w * w;
		if (len > 0) len = 1 / Math.sqrt(len);
		out[0] = x * len;
		out[1] = y * len;
		out[2] = z * len;
		out[3] = w * len;
		return out;
	}
	/**
	* Calculates the dot product of two vec4's
	*
	* @param {vec4} a the first operand
	* @param {vec4} b the second operand
	* @returns {Number} dot product of a and b
	*/
	function dot$1(a, b) {
		return a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3];
	}
	//#endregion
	//#region node_modules/ogl/src/math/functions/QuatFunc.js
	/**
	* Set a quat to the identity quaternion
	*
	* @param {quat} out the receiving quaternion
	* @returns {quat} out
	*/
	function identity$2(out) {
		out[0] = 0;
		out[1] = 0;
		out[2] = 0;
		out[3] = 1;
		return out;
	}
	/**
	* Sets a quat from the given angle and rotation axis,
	* then returns it.
	*
	* @param {quat} out the receiving quaternion
	* @param {vec3} axis the axis around which to rotate
	* @param {Number} rad the angle in radians
	* @returns {quat} out
	**/
	function setAxisAngle(out, axis, rad) {
		rad = rad * .5;
		let s = Math.sin(rad);
		out[0] = s * axis[0];
		out[1] = s * axis[1];
		out[2] = s * axis[2];
		out[3] = Math.cos(rad);
		return out;
	}
	/**
	* Multiplies two quats
	*
	* @param {quat} out the receiving quaternion
	* @param {quat} a the first operand
	* @param {quat} b the second operand
	* @returns {quat} out
	*/
	function multiply$2(out, a, b) {
		let ax = a[0], ay = a[1], az = a[2], aw = a[3];
		let bx = b[0], by = b[1], bz = b[2], bw = b[3];
		out[0] = ax * bw + aw * bx + ay * bz - az * by;
		out[1] = ay * bw + aw * by + az * bx - ax * bz;
		out[2] = az * bw + aw * bz + ax * by - ay * bx;
		out[3] = aw * bw - ax * bx - ay * by - az * bz;
		return out;
	}
	/**
	* Rotates a quaternion by the given angle about the X axis
	*
	* @param {quat} out quat receiving operation result
	* @param {quat} a quat to rotate
	* @param {number} rad angle (in radians) to rotate
	* @returns {quat} out
	*/
	function rotateX(out, a, rad) {
		rad *= .5;
		let ax = a[0], ay = a[1], az = a[2], aw = a[3];
		let bx = Math.sin(rad), bw = Math.cos(rad);
		out[0] = ax * bw + aw * bx;
		out[1] = ay * bw + az * bx;
		out[2] = az * bw - ay * bx;
		out[3] = aw * bw - ax * bx;
		return out;
	}
	/**
	* Rotates a quaternion by the given angle about the Y axis
	*
	* @param {quat} out quat receiving operation result
	* @param {quat} a quat to rotate
	* @param {number} rad angle (in radians) to rotate
	* @returns {quat} out
	*/
	function rotateY(out, a, rad) {
		rad *= .5;
		let ax = a[0], ay = a[1], az = a[2], aw = a[3];
		let by = Math.sin(rad), bw = Math.cos(rad);
		out[0] = ax * bw - az * by;
		out[1] = ay * bw + aw * by;
		out[2] = az * bw + ax * by;
		out[3] = aw * bw - ay * by;
		return out;
	}
	/**
	* Rotates a quaternion by the given angle about the Z axis
	*
	* @param {quat} out quat receiving operation result
	* @param {quat} a quat to rotate
	* @param {number} rad angle (in radians) to rotate
	* @returns {quat} out
	*/
	function rotateZ(out, a, rad) {
		rad *= .5;
		let ax = a[0], ay = a[1], az = a[2], aw = a[3];
		let bz = Math.sin(rad), bw = Math.cos(rad);
		out[0] = ax * bw + ay * bz;
		out[1] = ay * bw - ax * bz;
		out[2] = az * bw + aw * bz;
		out[3] = aw * bw - az * bz;
		return out;
	}
	/**
	* Performs a spherical linear interpolation between two quat
	*
	* @param {quat} out the receiving quaternion
	* @param {quat} a the first operand
	* @param {quat} b the second operand
	* @param {Number} t interpolation amount between the two inputs
	* @returns {quat} out
	*/
	function slerp(out, a, b, t) {
		let ax = a[0], ay = a[1], az = a[2], aw = a[3];
		let bx = b[0], by = b[1], bz = b[2], bw = b[3];
		let omega, cosom, sinom, scale0, scale1;
		cosom = ax * bx + ay * by + az * bz + aw * bw;
		if (cosom < 0) {
			cosom = -cosom;
			bx = -bx;
			by = -by;
			bz = -bz;
			bw = -bw;
		}
		if (1 - cosom > 1e-6) {
			omega = Math.acos(cosom);
			sinom = Math.sin(omega);
			scale0 = Math.sin((1 - t) * omega) / sinom;
			scale1 = Math.sin(t * omega) / sinom;
		} else {
			scale0 = 1 - t;
			scale1 = t;
		}
		out[0] = scale0 * ax + scale1 * bx;
		out[1] = scale0 * ay + scale1 * by;
		out[2] = scale0 * az + scale1 * bz;
		out[3] = scale0 * aw + scale1 * bw;
		return out;
	}
	/**
	* Calculates the inverse of a quat
	*
	* @param {quat} out the receiving quaternion
	* @param {quat} a quat to calculate inverse of
	* @returns {quat} out
	*/
	function invert$2(out, a) {
		let a0 = a[0], a1 = a[1], a2 = a[2], a3 = a[3];
		let dot = a0 * a0 + a1 * a1 + a2 * a2 + a3 * a3;
		let invDot = dot ? 1 / dot : 0;
		out[0] = -a0 * invDot;
		out[1] = -a1 * invDot;
		out[2] = -a2 * invDot;
		out[3] = a3 * invDot;
		return out;
	}
	/**
	* Calculates the conjugate of a quat
	* If the quaternion is normalized, this function is faster than quat.inverse and produces the same result.
	*
	* @param {quat} out the receiving quaternion
	* @param {quat} a quat to calculate conjugate of
	* @returns {quat} out
	*/
	function conjugate(out, a) {
		out[0] = -a[0];
		out[1] = -a[1];
		out[2] = -a[2];
		out[3] = a[3];
		return out;
	}
	/**
	* Creates a quaternion from the given 3x3 rotation matrix.
	*
	* NOTE: The resultant quaternion is not normalized, so you should be sure
	* to renormalize the quaternion yourself where necessary.
	*
	* @param {quat} out the receiving quaternion
	* @param {mat3} m rotation matrix
	* @returns {quat} out
	* @function
	*/
	function fromMat3(out, m) {
		let fTrace = m[0] + m[4] + m[8];
		let fRoot;
		if (fTrace > 0) {
			fRoot = Math.sqrt(fTrace + 1);
			out[3] = .5 * fRoot;
			fRoot = .5 / fRoot;
			out[0] = (m[5] - m[7]) * fRoot;
			out[1] = (m[6] - m[2]) * fRoot;
			out[2] = (m[1] - m[3]) * fRoot;
		} else {
			let i = 0;
			if (m[4] > m[0]) i = 1;
			if (m[8] > m[i * 3 + i]) i = 2;
			let j = (i + 1) % 3;
			let k = (i + 2) % 3;
			fRoot = Math.sqrt(m[i * 3 + i] - m[j * 3 + j] - m[k * 3 + k] + 1);
			out[i] = .5 * fRoot;
			fRoot = .5 / fRoot;
			out[3] = (m[j * 3 + k] - m[k * 3 + j]) * fRoot;
			out[j] = (m[j * 3 + i] + m[i * 3 + j]) * fRoot;
			out[k] = (m[k * 3 + i] + m[i * 3 + k]) * fRoot;
		}
		return out;
	}
	/**
	* Creates a quaternion from the given euler angle x, y, z.
	*
	* @param {quat} out the receiving quaternion
	* @param {vec3} euler Angles to rotate around each axis in degrees.
	* @param {String} order detailing order of operations. Default 'XYZ'.
	* @returns {quat} out
	* @function
	*/
	function fromEuler(out, euler, order = "YXZ") {
		let sx = Math.sin(euler[0] * .5);
		let cx = Math.cos(euler[0] * .5);
		let sy = Math.sin(euler[1] * .5);
		let cy = Math.cos(euler[1] * .5);
		let sz = Math.sin(euler[2] * .5);
		let cz = Math.cos(euler[2] * .5);
		if (order === "XYZ") {
			out[0] = sx * cy * cz + cx * sy * sz;
			out[1] = cx * sy * cz - sx * cy * sz;
			out[2] = cx * cy * sz + sx * sy * cz;
			out[3] = cx * cy * cz - sx * sy * sz;
		} else if (order === "YXZ") {
			out[0] = sx * cy * cz + cx * sy * sz;
			out[1] = cx * sy * cz - sx * cy * sz;
			out[2] = cx * cy * sz - sx * sy * cz;
			out[3] = cx * cy * cz + sx * sy * sz;
		} else if (order === "ZXY") {
			out[0] = sx * cy * cz - cx * sy * sz;
			out[1] = cx * sy * cz + sx * cy * sz;
			out[2] = cx * cy * sz + sx * sy * cz;
			out[3] = cx * cy * cz - sx * sy * sz;
		} else if (order === "ZYX") {
			out[0] = sx * cy * cz - cx * sy * sz;
			out[1] = cx * sy * cz + sx * cy * sz;
			out[2] = cx * cy * sz - sx * sy * cz;
			out[3] = cx * cy * cz + sx * sy * sz;
		} else if (order === "YZX") {
			out[0] = sx * cy * cz + cx * sy * sz;
			out[1] = cx * sy * cz + sx * cy * sz;
			out[2] = cx * cy * sz - sx * sy * cz;
			out[3] = cx * cy * cz - sx * sy * sz;
		} else if (order === "XZY") {
			out[0] = sx * cy * cz - cx * sy * sz;
			out[1] = cx * sy * cz - sx * cy * sz;
			out[2] = cx * cy * sz + sx * sy * cz;
			out[3] = cx * cy * cz + sx * sy * sz;
		}
		return out;
	}
	/**
	* Copy the values from one quat to another
	*
	* @param {quat} out the receiving quaternion
	* @param {quat} a the source quaternion
	* @returns {quat} out
	* @function
	*/
	var copy$2 = copy$3;
	/**
	* Set the components of a quat to the given values
	*
	* @param {quat} out the receiving quaternion
	* @param {Number} x X component
	* @param {Number} y Y component
	* @param {Number} z Z component
	* @param {Number} w W component
	* @returns {quat} out
	* @function
	*/
	var set$2 = set$3;
	/**
	* Calculates the dot product of two quat's
	*
	* @param {quat} a the first operand
	* @param {quat} b the second operand
	* @returns {Number} dot product of a and b
	* @function
	*/
	var dot = dot$1;
	/**
	* Normalize a quat
	*
	* @param {quat} out the receiving quaternion
	* @param {quat} a quaternion to normalize
	* @returns {quat} out
	* @function
	*/
	var normalize = normalize$1;
	//#endregion
	//#region node_modules/ogl/src/math/Quat.js
	var Quat = class extends Array {
		constructor(x = 0, y = 0, z = 0, w = 1) {
			super(x, y, z, w);
			this.onChange = () => {};
			this._target = this;
			const triggerProps = [
				"0",
				"1",
				"2",
				"3"
			];
			return new Proxy(this, { set(target, property) {
				const success = Reflect.set(...arguments);
				if (success && triggerProps.includes(property)) target.onChange();
				return success;
			} });
		}
		get x() {
			return this[0];
		}
		get y() {
			return this[1];
		}
		get z() {
			return this[2];
		}
		get w() {
			return this[3];
		}
		set x(v) {
			this._target[0] = v;
			this.onChange();
		}
		set y(v) {
			this._target[1] = v;
			this.onChange();
		}
		set z(v) {
			this._target[2] = v;
			this.onChange();
		}
		set w(v) {
			this._target[3] = v;
			this.onChange();
		}
		identity() {
			identity$2(this._target);
			this.onChange();
			return this;
		}
		set(x, y, z, w) {
			if (x.length) return this.copy(x);
			set$2(this._target, x, y, z, w);
			this.onChange();
			return this;
		}
		rotateX(a) {
			rotateX(this._target, this._target, a);
			this.onChange();
			return this;
		}
		rotateY(a) {
			rotateY(this._target, this._target, a);
			this.onChange();
			return this;
		}
		rotateZ(a) {
			rotateZ(this._target, this._target, a);
			this.onChange();
			return this;
		}
		inverse(q = this._target) {
			invert$2(this._target, q);
			this.onChange();
			return this;
		}
		conjugate(q = this._target) {
			conjugate(this._target, q);
			this.onChange();
			return this;
		}
		copy(q) {
			copy$2(this._target, q);
			this.onChange();
			return this;
		}
		normalize(q = this._target) {
			normalize(this._target, q);
			this.onChange();
			return this;
		}
		multiply(qA, qB) {
			if (qB) multiply$2(this._target, qA, qB);
			else multiply$2(this._target, this._target, qA);
			this.onChange();
			return this;
		}
		dot(v) {
			return dot(this._target, v);
		}
		fromMatrix3(matrix3) {
			fromMat3(this._target, matrix3);
			this.onChange();
			return this;
		}
		fromEuler(euler, isInternal) {
			fromEuler(this._target, euler, euler.order);
			if (!isInternal) this.onChange();
			return this;
		}
		fromAxisAngle(axis, a) {
			setAxisAngle(this._target, axis, a);
			this.onChange();
			return this;
		}
		slerp(q, t) {
			slerp(this._target, this._target, q, t);
			this.onChange();
			return this;
		}
		fromArray(a, o = 0) {
			this._target[0] = a[o];
			this._target[1] = a[o + 1];
			this._target[2] = a[o + 2];
			this._target[3] = a[o + 3];
			this.onChange();
			return this;
		}
		toArray(a = [], o = 0) {
			a[o] = this[0];
			a[o + 1] = this[1];
			a[o + 2] = this[2];
			a[o + 3] = this[3];
			return a;
		}
	};
	//#endregion
	//#region node_modules/ogl/src/math/functions/Mat4Func.js
	var EPSILON = 1e-6;
	/**
	* Copy the values from one mat4 to another
	*
	* @param {mat4} out the receiving matrix
	* @param {mat4} a the source matrix
	* @returns {mat4} out
	*/
	function copy$1(out, a) {
		out[0] = a[0];
		out[1] = a[1];
		out[2] = a[2];
		out[3] = a[3];
		out[4] = a[4];
		out[5] = a[5];
		out[6] = a[6];
		out[7] = a[7];
		out[8] = a[8];
		out[9] = a[9];
		out[10] = a[10];
		out[11] = a[11];
		out[12] = a[12];
		out[13] = a[13];
		out[14] = a[14];
		out[15] = a[15];
		return out;
	}
	/**
	* Set the components of a mat4 to the given values
	*
	* @param {mat4} out the receiving matrix
	* @returns {mat4} out
	*/
	function set$1(out, m00, m01, m02, m03, m10, m11, m12, m13, m20, m21, m22, m23, m30, m31, m32, m33) {
		out[0] = m00;
		out[1] = m01;
		out[2] = m02;
		out[3] = m03;
		out[4] = m10;
		out[5] = m11;
		out[6] = m12;
		out[7] = m13;
		out[8] = m20;
		out[9] = m21;
		out[10] = m22;
		out[11] = m23;
		out[12] = m30;
		out[13] = m31;
		out[14] = m32;
		out[15] = m33;
		return out;
	}
	/**
	* Set a mat4 to the identity matrix
	*
	* @param {mat4} out the receiving matrix
	* @returns {mat4} out
	*/
	function identity$1(out) {
		out[0] = 1;
		out[1] = 0;
		out[2] = 0;
		out[3] = 0;
		out[4] = 0;
		out[5] = 1;
		out[6] = 0;
		out[7] = 0;
		out[8] = 0;
		out[9] = 0;
		out[10] = 1;
		out[11] = 0;
		out[12] = 0;
		out[13] = 0;
		out[14] = 0;
		out[15] = 1;
		return out;
	}
	/**
	* Inverts a mat4
	*
	* @param {mat4} out the receiving matrix
	* @param {mat4} a the source matrix
	* @returns {mat4} out
	*/
	function invert$1(out, a) {
		let a00 = a[0], a01 = a[1], a02 = a[2], a03 = a[3];
		let a10 = a[4], a11 = a[5], a12 = a[6], a13 = a[7];
		let a20 = a[8], a21 = a[9], a22 = a[10], a23 = a[11];
		let a30 = a[12], a31 = a[13], a32 = a[14], a33 = a[15];
		let b00 = a00 * a11 - a01 * a10;
		let b01 = a00 * a12 - a02 * a10;
		let b02 = a00 * a13 - a03 * a10;
		let b03 = a01 * a12 - a02 * a11;
		let b04 = a01 * a13 - a03 * a11;
		let b05 = a02 * a13 - a03 * a12;
		let b06 = a20 * a31 - a21 * a30;
		let b07 = a20 * a32 - a22 * a30;
		let b08 = a20 * a33 - a23 * a30;
		let b09 = a21 * a32 - a22 * a31;
		let b10 = a21 * a33 - a23 * a31;
		let b11 = a22 * a33 - a23 * a32;
		let det = b00 * b11 - b01 * b10 + b02 * b09 + b03 * b08 - b04 * b07 + b05 * b06;
		if (!det) return null;
		det = 1 / det;
		out[0] = (a11 * b11 - a12 * b10 + a13 * b09) * det;
		out[1] = (a02 * b10 - a01 * b11 - a03 * b09) * det;
		out[2] = (a31 * b05 - a32 * b04 + a33 * b03) * det;
		out[3] = (a22 * b04 - a21 * b05 - a23 * b03) * det;
		out[4] = (a12 * b08 - a10 * b11 - a13 * b07) * det;
		out[5] = (a00 * b11 - a02 * b08 + a03 * b07) * det;
		out[6] = (a32 * b02 - a30 * b05 - a33 * b01) * det;
		out[7] = (a20 * b05 - a22 * b02 + a23 * b01) * det;
		out[8] = (a10 * b10 - a11 * b08 + a13 * b06) * det;
		out[9] = (a01 * b08 - a00 * b10 - a03 * b06) * det;
		out[10] = (a30 * b04 - a31 * b02 + a33 * b00) * det;
		out[11] = (a21 * b02 - a20 * b04 - a23 * b00) * det;
		out[12] = (a11 * b07 - a10 * b09 - a12 * b06) * det;
		out[13] = (a00 * b09 - a01 * b07 + a02 * b06) * det;
		out[14] = (a31 * b01 - a30 * b03 - a32 * b00) * det;
		out[15] = (a20 * b03 - a21 * b01 + a22 * b00) * det;
		return out;
	}
	/**
	* Calculates the determinant of a mat4
	*
	* @param {mat4} a the source matrix
	* @returns {Number} determinant of a
	*/
	function determinant(a) {
		let a00 = a[0], a01 = a[1], a02 = a[2], a03 = a[3];
		let a10 = a[4], a11 = a[5], a12 = a[6], a13 = a[7];
		let a20 = a[8], a21 = a[9], a22 = a[10], a23 = a[11];
		let a30 = a[12], a31 = a[13], a32 = a[14], a33 = a[15];
		let b00 = a00 * a11 - a01 * a10;
		let b01 = a00 * a12 - a02 * a10;
		let b02 = a00 * a13 - a03 * a10;
		let b03 = a01 * a12 - a02 * a11;
		let b04 = a01 * a13 - a03 * a11;
		let b05 = a02 * a13 - a03 * a12;
		let b06 = a20 * a31 - a21 * a30;
		let b07 = a20 * a32 - a22 * a30;
		let b08 = a20 * a33 - a23 * a30;
		let b09 = a21 * a32 - a22 * a31;
		let b10 = a21 * a33 - a23 * a31;
		return b00 * (a22 * a33 - a23 * a32) - b01 * b10 + b02 * b09 + b03 * b08 - b04 * b07 + b05 * b06;
	}
	/**
	* Multiplies two mat4s
	*
	* @param {mat4} out the receiving matrix
	* @param {mat4} a the first operand
	* @param {mat4} b the second operand
	* @returns {mat4} out
	*/
	function multiply$1(out, a, b) {
		let a00 = a[0], a01 = a[1], a02 = a[2], a03 = a[3];
		let a10 = a[4], a11 = a[5], a12 = a[6], a13 = a[7];
		let a20 = a[8], a21 = a[9], a22 = a[10], a23 = a[11];
		let a30 = a[12], a31 = a[13], a32 = a[14], a33 = a[15];
		let b0 = b[0], b1 = b[1], b2 = b[2], b3 = b[3];
		out[0] = b0 * a00 + b1 * a10 + b2 * a20 + b3 * a30;
		out[1] = b0 * a01 + b1 * a11 + b2 * a21 + b3 * a31;
		out[2] = b0 * a02 + b1 * a12 + b2 * a22 + b3 * a32;
		out[3] = b0 * a03 + b1 * a13 + b2 * a23 + b3 * a33;
		b0 = b[4];
		b1 = b[5];
		b2 = b[6];
		b3 = b[7];
		out[4] = b0 * a00 + b1 * a10 + b2 * a20 + b3 * a30;
		out[5] = b0 * a01 + b1 * a11 + b2 * a21 + b3 * a31;
		out[6] = b0 * a02 + b1 * a12 + b2 * a22 + b3 * a32;
		out[7] = b0 * a03 + b1 * a13 + b2 * a23 + b3 * a33;
		b0 = b[8];
		b1 = b[9];
		b2 = b[10];
		b3 = b[11];
		out[8] = b0 * a00 + b1 * a10 + b2 * a20 + b3 * a30;
		out[9] = b0 * a01 + b1 * a11 + b2 * a21 + b3 * a31;
		out[10] = b0 * a02 + b1 * a12 + b2 * a22 + b3 * a32;
		out[11] = b0 * a03 + b1 * a13 + b2 * a23 + b3 * a33;
		b0 = b[12];
		b1 = b[13];
		b2 = b[14];
		b3 = b[15];
		out[12] = b0 * a00 + b1 * a10 + b2 * a20 + b3 * a30;
		out[13] = b0 * a01 + b1 * a11 + b2 * a21 + b3 * a31;
		out[14] = b0 * a02 + b1 * a12 + b2 * a22 + b3 * a32;
		out[15] = b0 * a03 + b1 * a13 + b2 * a23 + b3 * a33;
		return out;
	}
	/**
	* Translate a mat4 by the given vector
	*
	* @param {mat4} out the receiving matrix
	* @param {mat4} a the matrix to translate
	* @param {vec3} v vector to translate by
	* @returns {mat4} out
	*/
	function translate$1(out, a, v) {
		let x = v[0], y = v[1], z = v[2];
		let a00, a01, a02, a03;
		let a10, a11, a12, a13;
		let a20, a21, a22, a23;
		if (a === out) {
			out[12] = a[0] * x + a[4] * y + a[8] * z + a[12];
			out[13] = a[1] * x + a[5] * y + a[9] * z + a[13];
			out[14] = a[2] * x + a[6] * y + a[10] * z + a[14];
			out[15] = a[3] * x + a[7] * y + a[11] * z + a[15];
		} else {
			a00 = a[0];
			a01 = a[1];
			a02 = a[2];
			a03 = a[3];
			a10 = a[4];
			a11 = a[5];
			a12 = a[6];
			a13 = a[7];
			a20 = a[8];
			a21 = a[9];
			a22 = a[10];
			a23 = a[11];
			out[0] = a00;
			out[1] = a01;
			out[2] = a02;
			out[3] = a03;
			out[4] = a10;
			out[5] = a11;
			out[6] = a12;
			out[7] = a13;
			out[8] = a20;
			out[9] = a21;
			out[10] = a22;
			out[11] = a23;
			out[12] = a00 * x + a10 * y + a20 * z + a[12];
			out[13] = a01 * x + a11 * y + a21 * z + a[13];
			out[14] = a02 * x + a12 * y + a22 * z + a[14];
			out[15] = a03 * x + a13 * y + a23 * z + a[15];
		}
		return out;
	}
	/**
	* Scales the mat4 by the dimensions in the given vec3 not using vectorization
	*
	* @param {mat4} out the receiving matrix
	* @param {mat4} a the matrix to scale
	* @param {vec3} v the vec3 to scale the matrix by
	* @returns {mat4} out
	**/
	function scale$1(out, a, v) {
		let x = v[0], y = v[1], z = v[2];
		out[0] = a[0] * x;
		out[1] = a[1] * x;
		out[2] = a[2] * x;
		out[3] = a[3] * x;
		out[4] = a[4] * y;
		out[5] = a[5] * y;
		out[6] = a[6] * y;
		out[7] = a[7] * y;
		out[8] = a[8] * z;
		out[9] = a[9] * z;
		out[10] = a[10] * z;
		out[11] = a[11] * z;
		out[12] = a[12];
		out[13] = a[13];
		out[14] = a[14];
		out[15] = a[15];
		return out;
	}
	/**
	* Rotates a mat4 by the given angle around the given axis
	*
	* @param {mat4} out the receiving matrix
	* @param {mat4} a the matrix to rotate
	* @param {Number} rad the angle to rotate the matrix by
	* @param {vec3} axis the axis to rotate around
	* @returns {mat4} out
	*/
	function rotate$1(out, a, rad, axis) {
		let x = axis[0], y = axis[1], z = axis[2];
		let len = Math.hypot(x, y, z);
		let s, c, t;
		let a00, a01, a02, a03;
		let a10, a11, a12, a13;
		let a20, a21, a22, a23;
		let b00, b01, b02;
		let b10, b11, b12;
		let b20, b21, b22;
		if (Math.abs(len) < EPSILON) return null;
		len = 1 / len;
		x *= len;
		y *= len;
		z *= len;
		s = Math.sin(rad);
		c = Math.cos(rad);
		t = 1 - c;
		a00 = a[0];
		a01 = a[1];
		a02 = a[2];
		a03 = a[3];
		a10 = a[4];
		a11 = a[5];
		a12 = a[6];
		a13 = a[7];
		a20 = a[8];
		a21 = a[9];
		a22 = a[10];
		a23 = a[11];
		b00 = x * x * t + c;
		b01 = y * x * t + z * s;
		b02 = z * x * t - y * s;
		b10 = x * y * t - z * s;
		b11 = y * y * t + c;
		b12 = z * y * t + x * s;
		b20 = x * z * t + y * s;
		b21 = y * z * t - x * s;
		b22 = z * z * t + c;
		out[0] = a00 * b00 + a10 * b01 + a20 * b02;
		out[1] = a01 * b00 + a11 * b01 + a21 * b02;
		out[2] = a02 * b00 + a12 * b01 + a22 * b02;
		out[3] = a03 * b00 + a13 * b01 + a23 * b02;
		out[4] = a00 * b10 + a10 * b11 + a20 * b12;
		out[5] = a01 * b10 + a11 * b11 + a21 * b12;
		out[6] = a02 * b10 + a12 * b11 + a22 * b12;
		out[7] = a03 * b10 + a13 * b11 + a23 * b12;
		out[8] = a00 * b20 + a10 * b21 + a20 * b22;
		out[9] = a01 * b20 + a11 * b21 + a21 * b22;
		out[10] = a02 * b20 + a12 * b21 + a22 * b22;
		out[11] = a03 * b20 + a13 * b21 + a23 * b22;
		if (a !== out) {
			out[12] = a[12];
			out[13] = a[13];
			out[14] = a[14];
			out[15] = a[15];
		}
		return out;
	}
	/**
	* Returns the translation vector component of a transformation
	*  matrix. If a matrix is built with fromRotationTranslation,
	*  the returned vector will be the same as the translation vector
	*  originally supplied.
	* @param  {vec3} out Vector to receive translation component
	* @param  {mat4} mat Matrix to be decomposed (input)
	* @return {vec3} out
	*/
	function getTranslation(out, mat) {
		out[0] = mat[12];
		out[1] = mat[13];
		out[2] = mat[14];
		return out;
	}
	/**
	* Returns the scaling factor component of a transformation
	*  matrix. If a matrix is built with fromRotationTranslationScale
	*  with a normalized Quaternion paramter, the returned vector will be
	*  the same as the scaling vector
	*  originally supplied.
	* @param  {vec3} out Vector to receive scaling factor component
	* @param  {mat4} mat Matrix to be decomposed (input)
	* @return {vec3} out
	*/
	function getScaling(out, mat) {
		let m11 = mat[0];
		let m12 = mat[1];
		let m13 = mat[2];
		let m21 = mat[4];
		let m22 = mat[5];
		let m23 = mat[6];
		let m31 = mat[8];
		let m32 = mat[9];
		let m33 = mat[10];
		out[0] = Math.hypot(m11, m12, m13);
		out[1] = Math.hypot(m21, m22, m23);
		out[2] = Math.hypot(m31, m32, m33);
		return out;
	}
	function getMaxScaleOnAxis(mat) {
		let m11 = mat[0];
		let m12 = mat[1];
		let m13 = mat[2];
		let m21 = mat[4];
		let m22 = mat[5];
		let m23 = mat[6];
		let m31 = mat[8];
		let m32 = mat[9];
		let m33 = mat[10];
		const x = m11 * m11 + m12 * m12 + m13 * m13;
		const y = m21 * m21 + m22 * m22 + m23 * m23;
		const z = m31 * m31 + m32 * m32 + m33 * m33;
		return Math.sqrt(Math.max(x, y, z));
	}
	/**
	* Returns a quaternion representing the rotational component
	*  of a transformation matrix. If a matrix is built with
	*  fromRotationTranslation, the returned quaternion will be the
	*  same as the quaternion originally supplied.
	* @param {quat} out Quaternion to receive the rotation component
	* @param {mat4} mat Matrix to be decomposed (input)
	* @return {quat} out
	*/
	var getRotation = (function() {
		const temp = [
			1,
			1,
			1
		];
		return function(out, mat) {
			let scaling = temp;
			getScaling(scaling, mat);
			let is1 = 1 / scaling[0];
			let is2 = 1 / scaling[1];
			let is3 = 1 / scaling[2];
			let sm11 = mat[0] * is1;
			let sm12 = mat[1] * is2;
			let sm13 = mat[2] * is3;
			let sm21 = mat[4] * is1;
			let sm22 = mat[5] * is2;
			let sm23 = mat[6] * is3;
			let sm31 = mat[8] * is1;
			let sm32 = mat[9] * is2;
			let sm33 = mat[10] * is3;
			let trace = sm11 + sm22 + sm33;
			let S = 0;
			if (trace > 0) {
				S = Math.sqrt(trace + 1) * 2;
				out[3] = .25 * S;
				out[0] = (sm23 - sm32) / S;
				out[1] = (sm31 - sm13) / S;
				out[2] = (sm12 - sm21) / S;
			} else if (sm11 > sm22 && sm11 > sm33) {
				S = Math.sqrt(1 + sm11 - sm22 - sm33) * 2;
				out[3] = (sm23 - sm32) / S;
				out[0] = .25 * S;
				out[1] = (sm12 + sm21) / S;
				out[2] = (sm31 + sm13) / S;
			} else if (sm22 > sm33) {
				S = Math.sqrt(1 + sm22 - sm11 - sm33) * 2;
				out[3] = (sm31 - sm13) / S;
				out[0] = (sm12 + sm21) / S;
				out[1] = .25 * S;
				out[2] = (sm23 + sm32) / S;
			} else {
				S = Math.sqrt(1 + sm33 - sm11 - sm22) * 2;
				out[3] = (sm12 - sm21) / S;
				out[0] = (sm31 + sm13) / S;
				out[1] = (sm23 + sm32) / S;
				out[2] = .25 * S;
			}
			return out;
		};
	})();
	/**
	* From glTF-Transform
	* https://github.com/donmccurdy/glTF-Transform/blob/main/packages/core/src/utils/math-utils.ts
	*
	* Decompose a mat4 to TRS properties.
	*
	* Equivalent to the Matrix4 decompose() method in three.js, and intentionally not using the
	* gl-matrix version. See: https://github.com/toji/gl-matrix/issues/408
	*
	* @param {mat4} srcMat Matrix element, to be decomposed to TRS properties.
	* @param {quat4} dstRotation Rotation element, to be overwritten.
	* @param {vec3} dstTranslation Translation element, to be overwritten.
	* @param {vec3} dstScale Scale element, to be overwritten
	*/
	function decompose(srcMat, dstRotation, dstTranslation, dstScale) {
		let sx = length([
			srcMat[0],
			srcMat[1],
			srcMat[2]
		]);
		const sy = length([
			srcMat[4],
			srcMat[5],
			srcMat[6]
		]);
		const sz = length([
			srcMat[8],
			srcMat[9],
			srcMat[10]
		]);
		if (determinant(srcMat) < 0) sx = -sx;
		dstTranslation[0] = srcMat[12];
		dstTranslation[1] = srcMat[13];
		dstTranslation[2] = srcMat[14];
		const _m1 = srcMat.slice();
		const invSX = 1 / sx;
		const invSY = 1 / sy;
		const invSZ = 1 / sz;
		_m1[0] *= invSX;
		_m1[1] *= invSX;
		_m1[2] *= invSX;
		_m1[4] *= invSY;
		_m1[5] *= invSY;
		_m1[6] *= invSY;
		_m1[8] *= invSZ;
		_m1[9] *= invSZ;
		_m1[10] *= invSZ;
		getRotation(dstRotation, _m1);
		dstScale[0] = sx;
		dstScale[1] = sy;
		dstScale[2] = sz;
	}
	/**
	* From glTF-Transform
	* https://github.com/donmccurdy/glTF-Transform/blob/main/packages/core/src/utils/math-utils.ts
	*
	* Compose TRS properties to a mat4.
	*
	* Equivalent to the Matrix4 compose() method in three.js, and intentionally not using the
	* gl-matrix version. See: https://github.com/toji/gl-matrix/issues/408
	*
	* @param {mat4} dstMat Matrix element, to be modified and returned.
	* @param {quat4} srcRotation Rotation element of matrix.
	* @param {vec3} srcTranslation Translation element of matrix.
	* @param {vec3} srcScale Scale element of matrix.
	* @returns {mat4} dstMat, overwritten to mat4 equivalent of given TRS properties.
	*/
	function compose(dstMat, srcRotation, srcTranslation, srcScale) {
		const te = dstMat;
		const x = srcRotation[0], y = srcRotation[1], z = srcRotation[2], w = srcRotation[3];
		const x2 = x + x, y2 = y + y, z2 = z + z;
		const xx = x * x2, xy = x * y2, xz = x * z2;
		const yy = y * y2, yz = y * z2, zz = z * z2;
		const wx = w * x2, wy = w * y2, wz = w * z2;
		const sx = srcScale[0], sy = srcScale[1], sz = srcScale[2];
		te[0] = (1 - (yy + zz)) * sx;
		te[1] = (xy + wz) * sx;
		te[2] = (xz - wy) * sx;
		te[3] = 0;
		te[4] = (xy - wz) * sy;
		te[5] = (1 - (xx + zz)) * sy;
		te[6] = (yz + wx) * sy;
		te[7] = 0;
		te[8] = (xz + wy) * sz;
		te[9] = (yz - wx) * sz;
		te[10] = (1 - (xx + yy)) * sz;
		te[11] = 0;
		te[12] = srcTranslation[0];
		te[13] = srcTranslation[1];
		te[14] = srcTranslation[2];
		te[15] = 1;
		return te;
	}
	/**
	* Calculates a 4x4 matrix from the given quaternion
	*
	* @param {mat4} out mat4 receiving operation result
	* @param {quat} q Quaternion to create matrix from
	*
	* @returns {mat4} out
	*/
	function fromQuat$1(out, q) {
		let x = q[0], y = q[1], z = q[2], w = q[3];
		let x2 = x + x;
		let y2 = y + y;
		let z2 = z + z;
		let xx = x * x2;
		let yx = y * x2;
		let yy = y * y2;
		let zx = z * x2;
		let zy = z * y2;
		let zz = z * z2;
		let wx = w * x2;
		let wy = w * y2;
		let wz = w * z2;
		out[0] = 1 - yy - zz;
		out[1] = yx + wz;
		out[2] = zx - wy;
		out[3] = 0;
		out[4] = yx - wz;
		out[5] = 1 - xx - zz;
		out[6] = zy + wx;
		out[7] = 0;
		out[8] = zx + wy;
		out[9] = zy - wx;
		out[10] = 1 - xx - yy;
		out[11] = 0;
		out[12] = 0;
		out[13] = 0;
		out[14] = 0;
		out[15] = 1;
		return out;
	}
	/**
	* Generates a perspective projection matrix with the given bounds
	*
	* @param {mat4} out mat4 frustum matrix will be written into
	* @param {number} fovy Vertical field of view in radians
	* @param {number} aspect Aspect ratio. typically viewport width/height
	* @param {number} near Near bound of the frustum
	* @param {number} far Far bound of the frustum
	* @returns {mat4} out
	*/
	function perspective(out, fovy, aspect, near, far) {
		let f = 1 / Math.tan(fovy / 2);
		let nf = 1 / (near - far);
		out[0] = f / aspect;
		out[1] = 0;
		out[2] = 0;
		out[3] = 0;
		out[4] = 0;
		out[5] = f;
		out[6] = 0;
		out[7] = 0;
		out[8] = 0;
		out[9] = 0;
		out[10] = (far + near) * nf;
		out[11] = -1;
		out[12] = 0;
		out[13] = 0;
		out[14] = 2 * far * near * nf;
		out[15] = 0;
		return out;
	}
	/**
	* Generates a orthogonal projection matrix with the given bounds
	*
	* @param {mat4} out mat4 frustum matrix will be written into
	* @param {number} left Left bound of the frustum
	* @param {number} right Right bound of the frustum
	* @param {number} bottom Bottom bound of the frustum
	* @param {number} top Top bound of the frustum
	* @param {number} near Near bound of the frustum
	* @param {number} far Far bound of the frustum
	* @returns {mat4} out
	*/
	function ortho(out, left, right, bottom, top, near, far) {
		let lr = 1 / (left - right);
		let bt = 1 / (bottom - top);
		let nf = 1 / (near - far);
		out[0] = -2 * lr;
		out[1] = 0;
		out[2] = 0;
		out[3] = 0;
		out[4] = 0;
		out[5] = -2 * bt;
		out[6] = 0;
		out[7] = 0;
		out[8] = 0;
		out[9] = 0;
		out[10] = 2 * nf;
		out[11] = 0;
		out[12] = (left + right) * lr;
		out[13] = (top + bottom) * bt;
		out[14] = (far + near) * nf;
		out[15] = 1;
		return out;
	}
	/**
	* Generates a matrix that makes something look at something else.
	*
	* @param {mat4} out mat4 frustum matrix will be written into
	* @param {vec3} eye Position of the viewer
	* @param {vec3} target Point the viewer is looking at
	* @param {vec3} up vec3 pointing up
	* @returns {mat4} out
	*/
	function targetTo(out, eye, target, up) {
		let eyex = eye[0], eyey = eye[1], eyez = eye[2], upx = up[0], upy = up[1], upz = up[2];
		let z0 = eyex - target[0], z1 = eyey - target[1], z2 = eyez - target[2];
		let len = z0 * z0 + z1 * z1 + z2 * z2;
		if (len === 0) z2 = 1;
		else {
			len = 1 / Math.sqrt(len);
			z0 *= len;
			z1 *= len;
			z2 *= len;
		}
		let x0 = upy * z2 - upz * z1, x1 = upz * z0 - upx * z2, x2 = upx * z1 - upy * z0;
		len = x0 * x0 + x1 * x1 + x2 * x2;
		if (len === 0) {
			if (upz) upx += 1e-6;
			else if (upy) upz += 1e-6;
			else upy += 1e-6;
			x0 = upy * z2 - upz * z1, x1 = upz * z0 - upx * z2, x2 = upx * z1 - upy * z0;
			len = x0 * x0 + x1 * x1 + x2 * x2;
		}
		len = 1 / Math.sqrt(len);
		x0 *= len;
		x1 *= len;
		x2 *= len;
		out[0] = x0;
		out[1] = x1;
		out[2] = x2;
		out[3] = 0;
		out[4] = z1 * x2 - z2 * x1;
		out[5] = z2 * x0 - z0 * x2;
		out[6] = z0 * x1 - z1 * x0;
		out[7] = 0;
		out[8] = z0;
		out[9] = z1;
		out[10] = z2;
		out[11] = 0;
		out[12] = eyex;
		out[13] = eyey;
		out[14] = eyez;
		out[15] = 1;
		return out;
	}
	/**
	* Adds two mat4's
	*
	* @param {mat4} out the receiving matrix
	* @param {mat4} a the first operand
	* @param {mat4} b the second operand
	* @returns {mat4} out
	*/
	function add(out, a, b) {
		out[0] = a[0] + b[0];
		out[1] = a[1] + b[1];
		out[2] = a[2] + b[2];
		out[3] = a[3] + b[3];
		out[4] = a[4] + b[4];
		out[5] = a[5] + b[5];
		out[6] = a[6] + b[6];
		out[7] = a[7] + b[7];
		out[8] = a[8] + b[8];
		out[9] = a[9] + b[9];
		out[10] = a[10] + b[10];
		out[11] = a[11] + b[11];
		out[12] = a[12] + b[12];
		out[13] = a[13] + b[13];
		out[14] = a[14] + b[14];
		out[15] = a[15] + b[15];
		return out;
	}
	/**
	* Subtracts matrix b from matrix a
	*
	* @param {mat4} out the receiving matrix
	* @param {mat4} a the first operand
	* @param {mat4} b the second operand
	* @returns {mat4} out
	*/
	function subtract(out, a, b) {
		out[0] = a[0] - b[0];
		out[1] = a[1] - b[1];
		out[2] = a[2] - b[2];
		out[3] = a[3] - b[3];
		out[4] = a[4] - b[4];
		out[5] = a[5] - b[5];
		out[6] = a[6] - b[6];
		out[7] = a[7] - b[7];
		out[8] = a[8] - b[8];
		out[9] = a[9] - b[9];
		out[10] = a[10] - b[10];
		out[11] = a[11] - b[11];
		out[12] = a[12] - b[12];
		out[13] = a[13] - b[13];
		out[14] = a[14] - b[14];
		out[15] = a[15] - b[15];
		return out;
	}
	/**
	* Multiply each element of the matrix by a scalar.
	*
	* @param {mat4} out the receiving matrix
	* @param {mat4} a the matrix to scale
	* @param {Number} b amount to scale the matrix's elements by
	* @returns {mat4} out
	*/
	function multiplyScalar(out, a, b) {
		out[0] = a[0] * b;
		out[1] = a[1] * b;
		out[2] = a[2] * b;
		out[3] = a[3] * b;
		out[4] = a[4] * b;
		out[5] = a[5] * b;
		out[6] = a[6] * b;
		out[7] = a[7] * b;
		out[8] = a[8] * b;
		out[9] = a[9] * b;
		out[10] = a[10] * b;
		out[11] = a[11] * b;
		out[12] = a[12] * b;
		out[13] = a[13] * b;
		out[14] = a[14] * b;
		out[15] = a[15] * b;
		return out;
	}
	//#endregion
	//#region node_modules/ogl/src/math/Mat4.js
	var Mat4 = class extends Array {
		constructor(m00 = 1, m01 = 0, m02 = 0, m03 = 0, m10 = 0, m11 = 1, m12 = 0, m13 = 0, m20 = 0, m21 = 0, m22 = 1, m23 = 0, m30 = 0, m31 = 0, m32 = 0, m33 = 1) {
			super(m00, m01, m02, m03, m10, m11, m12, m13, m20, m21, m22, m23, m30, m31, m32, m33);
			return this;
		}
		get x() {
			return this[12];
		}
		get y() {
			return this[13];
		}
		get z() {
			return this[14];
		}
		get w() {
			return this[15];
		}
		set x(v) {
			this[12] = v;
		}
		set y(v) {
			this[13] = v;
		}
		set z(v) {
			this[14] = v;
		}
		set w(v) {
			this[15] = v;
		}
		set(m00, m01, m02, m03, m10, m11, m12, m13, m20, m21, m22, m23, m30, m31, m32, m33) {
			if (m00.length) return this.copy(m00);
			set$1(this, m00, m01, m02, m03, m10, m11, m12, m13, m20, m21, m22, m23, m30, m31, m32, m33);
			return this;
		}
		translate(v, m = this) {
			translate$1(this, m, v);
			return this;
		}
		rotate(v, axis, m = this) {
			rotate$1(this, m, v, axis);
			return this;
		}
		scale(v, m = this) {
			scale$1(this, m, typeof v === "number" ? [
				v,
				v,
				v
			] : v);
			return this;
		}
		add(ma, mb) {
			if (mb) add(this, ma, mb);
			else add(this, this, ma);
			return this;
		}
		sub(ma, mb) {
			if (mb) subtract(this, ma, mb);
			else subtract(this, this, ma);
			return this;
		}
		multiply(ma, mb) {
			if (!ma.length) multiplyScalar(this, this, ma);
			else if (mb) multiply$1(this, ma, mb);
			else multiply$1(this, this, ma);
			return this;
		}
		identity() {
			identity$1(this);
			return this;
		}
		copy(m) {
			copy$1(this, m);
			return this;
		}
		fromPerspective({ fov, aspect, near, far } = {}) {
			perspective(this, fov, aspect, near, far);
			return this;
		}
		fromOrthogonal({ left, right, bottom, top, near, far }) {
			ortho(this, left, right, bottom, top, near, far);
			return this;
		}
		fromQuaternion(q) {
			fromQuat$1(this, q);
			return this;
		}
		setPosition(v) {
			this.x = v[0];
			this.y = v[1];
			this.z = v[2];
			return this;
		}
		inverse(m = this) {
			invert$1(this, m);
			return this;
		}
		compose(q, pos, scale) {
			compose(this, q, pos, scale);
			return this;
		}
		decompose(q, pos, scale) {
			decompose(this, q, pos, scale);
			return this;
		}
		getRotation(q) {
			getRotation(q, this);
			return this;
		}
		getTranslation(pos) {
			getTranslation(pos, this);
			return this;
		}
		getScaling(scale) {
			getScaling(scale, this);
			return this;
		}
		getMaxScaleOnAxis() {
			return getMaxScaleOnAxis(this);
		}
		lookAt(eye, target, up) {
			targetTo(this, eye, target, up);
			return this;
		}
		determinant() {
			return determinant(this);
		}
		fromArray(a, o = 0) {
			this[0] = a[o];
			this[1] = a[o + 1];
			this[2] = a[o + 2];
			this[3] = a[o + 3];
			this[4] = a[o + 4];
			this[5] = a[o + 5];
			this[6] = a[o + 6];
			this[7] = a[o + 7];
			this[8] = a[o + 8];
			this[9] = a[o + 9];
			this[10] = a[o + 10];
			this[11] = a[o + 11];
			this[12] = a[o + 12];
			this[13] = a[o + 13];
			this[14] = a[o + 14];
			this[15] = a[o + 15];
			return this;
		}
		toArray(a = [], o = 0) {
			a[o] = this[0];
			a[o + 1] = this[1];
			a[o + 2] = this[2];
			a[o + 3] = this[3];
			a[o + 4] = this[4];
			a[o + 5] = this[5];
			a[o + 6] = this[6];
			a[o + 7] = this[7];
			a[o + 8] = this[8];
			a[o + 9] = this[9];
			a[o + 10] = this[10];
			a[o + 11] = this[11];
			a[o + 12] = this[12];
			a[o + 13] = this[13];
			a[o + 14] = this[14];
			a[o + 15] = this[15];
			return a;
		}
	};
	//#endregion
	//#region node_modules/ogl/src/math/functions/EulerFunc.js
	function fromRotationMatrix(out, m, order = "YXZ") {
		if (order === "XYZ") {
			out[1] = Math.asin(Math.min(Math.max(m[8], -1), 1));
			if (Math.abs(m[8]) < .99999) {
				out[0] = Math.atan2(-m[9], m[10]);
				out[2] = Math.atan2(-m[4], m[0]);
			} else {
				out[0] = Math.atan2(m[6], m[5]);
				out[2] = 0;
			}
		} else if (order === "YXZ") {
			out[0] = Math.asin(-Math.min(Math.max(m[9], -1), 1));
			if (Math.abs(m[9]) < .99999) {
				out[1] = Math.atan2(m[8], m[10]);
				out[2] = Math.atan2(m[1], m[5]);
			} else {
				out[1] = Math.atan2(-m[2], m[0]);
				out[2] = 0;
			}
		} else if (order === "ZXY") {
			out[0] = Math.asin(Math.min(Math.max(m[6], -1), 1));
			if (Math.abs(m[6]) < .99999) {
				out[1] = Math.atan2(-m[2], m[10]);
				out[2] = Math.atan2(-m[4], m[5]);
			} else {
				out[1] = 0;
				out[2] = Math.atan2(m[1], m[0]);
			}
		} else if (order === "ZYX") {
			out[1] = Math.asin(-Math.min(Math.max(m[2], -1), 1));
			if (Math.abs(m[2]) < .99999) {
				out[0] = Math.atan2(m[6], m[10]);
				out[2] = Math.atan2(m[1], m[0]);
			} else {
				out[0] = 0;
				out[2] = Math.atan2(-m[4], m[5]);
			}
		} else if (order === "YZX") {
			out[2] = Math.asin(Math.min(Math.max(m[1], -1), 1));
			if (Math.abs(m[1]) < .99999) {
				out[0] = Math.atan2(-m[9], m[5]);
				out[1] = Math.atan2(-m[2], m[0]);
			} else {
				out[0] = 0;
				out[1] = Math.atan2(m[8], m[10]);
			}
		} else if (order === "XZY") {
			out[2] = Math.asin(-Math.min(Math.max(m[4], -1), 1));
			if (Math.abs(m[4]) < .99999) {
				out[0] = Math.atan2(m[6], m[5]);
				out[1] = Math.atan2(m[8], m[0]);
			} else {
				out[0] = Math.atan2(-m[9], m[10]);
				out[1] = 0;
			}
		}
		return out;
	}
	//#endregion
	//#region node_modules/ogl/src/math/Euler.js
	var tmpMat4 = /* @__PURE__ */ new Mat4();
	var Euler = class extends Array {
		constructor(x = 0, y = x, z = x, order = "YXZ") {
			super(x, y, z);
			this.order = order;
			this.onChange = () => {};
			this._target = this;
			const triggerProps = [
				"0",
				"1",
				"2"
			];
			return new Proxy(this, { set(target, property) {
				const success = Reflect.set(...arguments);
				if (success && triggerProps.includes(property)) target.onChange();
				return success;
			} });
		}
		get x() {
			return this[0];
		}
		get y() {
			return this[1];
		}
		get z() {
			return this[2];
		}
		set x(v) {
			this._target[0] = v;
			this.onChange();
		}
		set y(v) {
			this._target[1] = v;
			this.onChange();
		}
		set z(v) {
			this._target[2] = v;
			this.onChange();
		}
		set(x, y = x, z = x) {
			if (x.length) return this.copy(x);
			this._target[0] = x;
			this._target[1] = y;
			this._target[2] = z;
			this.onChange();
			return this;
		}
		copy(v) {
			this._target[0] = v[0];
			this._target[1] = v[1];
			this._target[2] = v[2];
			this.onChange();
			return this;
		}
		reorder(order) {
			this._target.order = order;
			this.onChange();
			return this;
		}
		fromRotationMatrix(m, order = this.order) {
			fromRotationMatrix(this._target, m, order);
			this.onChange();
			return this;
		}
		fromQuaternion(q, order = this.order, isInternal) {
			tmpMat4.fromQuaternion(q);
			this._target.fromRotationMatrix(tmpMat4, order);
			if (!isInternal) this.onChange();
			return this;
		}
		fromArray(a, o = 0) {
			this._target[0] = a[o];
			this._target[1] = a[o + 1];
			this._target[2] = a[o + 2];
			return this;
		}
		toArray(a = [], o = 0) {
			a[o] = this[0];
			a[o + 1] = this[1];
			a[o + 2] = this[2];
			return a;
		}
	};
	//#endregion
	//#region node_modules/ogl/src/core/Transform.js
	var Transform = class {
		constructor() {
			this.parent = null;
			this.children = [];
			this.visible = true;
			this.matrix = new Mat4();
			this.worldMatrix = new Mat4();
			this.matrixAutoUpdate = true;
			this.worldMatrixNeedsUpdate = false;
			this.position = new Vec3();
			this.quaternion = new Quat();
			this.scale = new Vec3(1);
			this.rotation = new Euler();
			this.up = new Vec3(0, 1, 0);
			this.rotation._target.onChange = () => this.quaternion.fromEuler(this.rotation, true);
			this.quaternion._target.onChange = () => this.rotation.fromQuaternion(this.quaternion, void 0, true);
		}
		setParent(parent, notifyParent = true) {
			if (this.parent && parent !== this.parent) this.parent.removeChild(this, false);
			this.parent = parent;
			if (notifyParent && parent) parent.addChild(this, false);
		}
		addChild(child, notifyChild = true) {
			if (!~this.children.indexOf(child)) this.children.push(child);
			if (notifyChild) child.setParent(this, false);
		}
		removeChild(child, notifyChild = true) {
			if (!!~this.children.indexOf(child)) this.children.splice(this.children.indexOf(child), 1);
			if (notifyChild) child.setParent(null, false);
		}
		updateMatrixWorld(force) {
			if (this.matrixAutoUpdate) this.updateMatrix();
			if (this.worldMatrixNeedsUpdate || force) {
				if (this.parent === null) this.worldMatrix.copy(this.matrix);
				else this.worldMatrix.multiply(this.parent.worldMatrix, this.matrix);
				this.worldMatrixNeedsUpdate = false;
				force = true;
			}
			for (let i = 0, l = this.children.length; i < l; i++) this.children[i].updateMatrixWorld(force);
		}
		updateMatrix() {
			this.matrix.compose(this.quaternion, this.position, this.scale);
			this.worldMatrixNeedsUpdate = true;
		}
		traverse(callback) {
			if (callback(this)) return;
			for (let i = 0, l = this.children.length; i < l; i++) this.children[i].traverse(callback);
		}
		decompose() {
			this.matrix.decompose(this.quaternion._target, this.position, this.scale);
			this.rotation.fromQuaternion(this.quaternion);
		}
		lookAt(target, invert = false) {
			if (invert) this.matrix.lookAt(this.position, target, this.up);
			else this.matrix.lookAt(target, this.position, this.up);
			this.matrix.getRotation(this.quaternion._target);
			this.rotation.fromQuaternion(this.quaternion);
		}
	};
	//#endregion
	//#region node_modules/ogl/src/math/functions/Mat3Func.js
	/**
	* Copies the upper-left 3x3 values into the given mat3.
	*
	* @param {mat3} out the receiving 3x3 matrix
	* @param {mat4} a   the source 4x4 matrix
	* @returns {mat3} out
	*/
	function fromMat4(out, a) {
		out[0] = a[0];
		out[1] = a[1];
		out[2] = a[2];
		out[3] = a[4];
		out[4] = a[5];
		out[5] = a[6];
		out[6] = a[8];
		out[7] = a[9];
		out[8] = a[10];
		return out;
	}
	/**
	* Calculates a 3x3 matrix from the given quaternion
	*
	* @param {mat3} out mat3 receiving operation result
	* @param {quat} q Quaternion to create matrix from
	*
	* @returns {mat3} out
	*/
	function fromQuat(out, q) {
		let x = q[0], y = q[1], z = q[2], w = q[3];
		let x2 = x + x;
		let y2 = y + y;
		let z2 = z + z;
		let xx = x * x2;
		let yx = y * x2;
		let yy = y * y2;
		let zx = z * x2;
		let zy = z * y2;
		let zz = z * z2;
		let wx = w * x2;
		let wy = w * y2;
		let wz = w * z2;
		out[0] = 1 - yy - zz;
		out[3] = yx - wz;
		out[6] = zx + wy;
		out[1] = yx + wz;
		out[4] = 1 - xx - zz;
		out[7] = zy - wx;
		out[2] = zx - wy;
		out[5] = zy + wx;
		out[8] = 1 - xx - yy;
		return out;
	}
	/**
	* Copy the values from one mat3 to another
	*
	* @param {mat3} out the receiving matrix
	* @param {mat3} a the source matrix
	* @returns {mat3} out
	*/
	function copy(out, a) {
		out[0] = a[0];
		out[1] = a[1];
		out[2] = a[2];
		out[3] = a[3];
		out[4] = a[4];
		out[5] = a[5];
		out[6] = a[6];
		out[7] = a[7];
		out[8] = a[8];
		return out;
	}
	/**
	* Set the components of a mat3 to the given values
	*
	* @param {mat3} out the receiving matrix
	* @returns {mat3} out
	*/
	function set(out, m00, m01, m02, m10, m11, m12, m20, m21, m22) {
		out[0] = m00;
		out[1] = m01;
		out[2] = m02;
		out[3] = m10;
		out[4] = m11;
		out[5] = m12;
		out[6] = m20;
		out[7] = m21;
		out[8] = m22;
		return out;
	}
	/**
	* Set a mat3 to the identity matrix
	*
	* @param {mat3} out the receiving matrix
	* @returns {mat3} out
	*/
	function identity(out) {
		out[0] = 1;
		out[1] = 0;
		out[2] = 0;
		out[3] = 0;
		out[4] = 1;
		out[5] = 0;
		out[6] = 0;
		out[7] = 0;
		out[8] = 1;
		return out;
	}
	/**
	* Inverts a mat3
	*
	* @param {mat3} out the receiving matrix
	* @param {mat3} a the source matrix
	* @returns {mat3} out
	*/
	function invert(out, a) {
		let a00 = a[0], a01 = a[1], a02 = a[2];
		let a10 = a[3], a11 = a[4], a12 = a[5];
		let a20 = a[6], a21 = a[7], a22 = a[8];
		let b01 = a22 * a11 - a12 * a21;
		let b11 = -a22 * a10 + a12 * a20;
		let b21 = a21 * a10 - a11 * a20;
		let det = a00 * b01 + a01 * b11 + a02 * b21;
		if (!det) return null;
		det = 1 / det;
		out[0] = b01 * det;
		out[1] = (-a22 * a01 + a02 * a21) * det;
		out[2] = (a12 * a01 - a02 * a11) * det;
		out[3] = b11 * det;
		out[4] = (a22 * a00 - a02 * a20) * det;
		out[5] = (-a12 * a00 + a02 * a10) * det;
		out[6] = b21 * det;
		out[7] = (-a21 * a00 + a01 * a20) * det;
		out[8] = (a11 * a00 - a01 * a10) * det;
		return out;
	}
	/**
	* Multiplies two mat3's
	*
	* @param {mat3} out the receiving matrix
	* @param {mat3} a the first operand
	* @param {mat3} b the second operand
	* @returns {mat3} out
	*/
	function multiply(out, a, b) {
		let a00 = a[0], a01 = a[1], a02 = a[2];
		let a10 = a[3], a11 = a[4], a12 = a[5];
		let a20 = a[6], a21 = a[7], a22 = a[8];
		let b00 = b[0], b01 = b[1], b02 = b[2];
		let b10 = b[3], b11 = b[4], b12 = b[5];
		let b20 = b[6], b21 = b[7], b22 = b[8];
		out[0] = b00 * a00 + b01 * a10 + b02 * a20;
		out[1] = b00 * a01 + b01 * a11 + b02 * a21;
		out[2] = b00 * a02 + b01 * a12 + b02 * a22;
		out[3] = b10 * a00 + b11 * a10 + b12 * a20;
		out[4] = b10 * a01 + b11 * a11 + b12 * a21;
		out[5] = b10 * a02 + b11 * a12 + b12 * a22;
		out[6] = b20 * a00 + b21 * a10 + b22 * a20;
		out[7] = b20 * a01 + b21 * a11 + b22 * a21;
		out[8] = b20 * a02 + b21 * a12 + b22 * a22;
		return out;
	}
	/**
	* Translate a mat3 by the given vector
	*
	* @param {mat3} out the receiving matrix
	* @param {mat3} a the matrix to translate
	* @param {vec2} v vector to translate by
	* @returns {mat3} out
	*/
	function translate(out, a, v) {
		let a00 = a[0], a01 = a[1], a02 = a[2], a10 = a[3], a11 = a[4], a12 = a[5], a20 = a[6], a21 = a[7], a22 = a[8], x = v[0], y = v[1];
		out[0] = a00;
		out[1] = a01;
		out[2] = a02;
		out[3] = a10;
		out[4] = a11;
		out[5] = a12;
		out[6] = x * a00 + y * a10 + a20;
		out[7] = x * a01 + y * a11 + a21;
		out[8] = x * a02 + y * a12 + a22;
		return out;
	}
	/**
	* Rotates a mat3 by the given angle
	*
	* @param {mat3} out the receiving matrix
	* @param {mat3} a the matrix to rotate
	* @param {Number} rad the angle to rotate the matrix by
	* @returns {mat3} out
	*/
	function rotate(out, a, rad) {
		let a00 = a[0], a01 = a[1], a02 = a[2], a10 = a[3], a11 = a[4], a12 = a[5], a20 = a[6], a21 = a[7], a22 = a[8], s = Math.sin(rad), c = Math.cos(rad);
		out[0] = c * a00 + s * a10;
		out[1] = c * a01 + s * a11;
		out[2] = c * a02 + s * a12;
		out[3] = c * a10 - s * a00;
		out[4] = c * a11 - s * a01;
		out[5] = c * a12 - s * a02;
		out[6] = a20;
		out[7] = a21;
		out[8] = a22;
		return out;
	}
	/**
	* Scales the mat3 by the dimensions in the given vec2
	*
	* @param {mat3} out the receiving matrix
	* @param {mat3} a the matrix to rotate
	* @param {vec2} v the vec2 to scale the matrix by
	* @returns {mat3} out
	**/
	function scale(out, a, v) {
		let x = v[0], y = v[1];
		out[0] = x * a[0];
		out[1] = x * a[1];
		out[2] = x * a[2];
		out[3] = y * a[3];
		out[4] = y * a[4];
		out[5] = y * a[5];
		out[6] = a[6];
		out[7] = a[7];
		out[8] = a[8];
		return out;
	}
	/**
	* Calculates a 3x3 normal matrix (transpose inverse) from the 4x4 matrix
	*
	* @param {mat3} out mat3 receiving operation result
	* @param {mat4} a Mat4 to derive the normal matrix from
	*
	* @returns {mat3} out
	*/
	function normalFromMat4(out, a) {
		let a00 = a[0], a01 = a[1], a02 = a[2], a03 = a[3];
		let a10 = a[4], a11 = a[5], a12 = a[6], a13 = a[7];
		let a20 = a[8], a21 = a[9], a22 = a[10], a23 = a[11];
		let a30 = a[12], a31 = a[13], a32 = a[14], a33 = a[15];
		let b00 = a00 * a11 - a01 * a10;
		let b01 = a00 * a12 - a02 * a10;
		let b02 = a00 * a13 - a03 * a10;
		let b03 = a01 * a12 - a02 * a11;
		let b04 = a01 * a13 - a03 * a11;
		let b05 = a02 * a13 - a03 * a12;
		let b06 = a20 * a31 - a21 * a30;
		let b07 = a20 * a32 - a22 * a30;
		let b08 = a20 * a33 - a23 * a30;
		let b09 = a21 * a32 - a22 * a31;
		let b10 = a21 * a33 - a23 * a31;
		let b11 = a22 * a33 - a23 * a32;
		let det = b00 * b11 - b01 * b10 + b02 * b09 + b03 * b08 - b04 * b07 + b05 * b06;
		if (!det) return null;
		det = 1 / det;
		out[0] = (a11 * b11 - a12 * b10 + a13 * b09) * det;
		out[1] = (a12 * b08 - a10 * b11 - a13 * b07) * det;
		out[2] = (a10 * b10 - a11 * b08 + a13 * b06) * det;
		out[3] = (a02 * b10 - a01 * b11 - a03 * b09) * det;
		out[4] = (a00 * b11 - a02 * b08 + a03 * b07) * det;
		out[5] = (a01 * b08 - a00 * b10 - a03 * b06) * det;
		out[6] = (a31 * b05 - a32 * b04 + a33 * b03) * det;
		out[7] = (a32 * b02 - a30 * b05 - a33 * b01) * det;
		out[8] = (a30 * b04 - a31 * b02 + a33 * b00) * det;
		return out;
	}
	//#endregion
	//#region node_modules/ogl/src/math/Mat3.js
	var Mat3 = class extends Array {
		constructor(m00 = 1, m01 = 0, m02 = 0, m10 = 0, m11 = 1, m12 = 0, m20 = 0, m21 = 0, m22 = 1) {
			super(m00, m01, m02, m10, m11, m12, m20, m21, m22);
			return this;
		}
		set(m00, m01, m02, m10, m11, m12, m20, m21, m22) {
			if (m00.length) return this.copy(m00);
			set(this, m00, m01, m02, m10, m11, m12, m20, m21, m22);
			return this;
		}
		translate(v, m = this) {
			translate(this, m, v);
			return this;
		}
		rotate(v, m = this) {
			rotate(this, m, v);
			return this;
		}
		scale(v, m = this) {
			scale(this, m, v);
			return this;
		}
		multiply(ma, mb) {
			if (mb) multiply(this, ma, mb);
			else multiply(this, this, ma);
			return this;
		}
		identity() {
			identity(this);
			return this;
		}
		copy(m) {
			copy(this, m);
			return this;
		}
		fromMatrix4(m) {
			fromMat4(this, m);
			return this;
		}
		fromQuaternion(q) {
			fromQuat(this, q);
			return this;
		}
		fromBasis(vec3a, vec3b, vec3c) {
			this.set(vec3a[0], vec3a[1], vec3a[2], vec3b[0], vec3b[1], vec3b[2], vec3c[0], vec3c[1], vec3c[2]);
			return this;
		}
		inverse(m = this) {
			invert(this, m);
			return this;
		}
		getNormalMatrix(m) {
			normalFromMat4(this, m);
			return this;
		}
	};
	//#endregion
	//#region node_modules/ogl/src/core/Mesh.js
	var ID$1 = 0;
	var Mesh = class extends Transform {
		constructor(gl, { geometry, program, mode = gl.TRIANGLES, frustumCulled = true, renderOrder = 0 } = {}) {
			super();
			if (!gl.canvas) console.error("gl not passed as first argument to Mesh");
			this.gl = gl;
			this.id = ID$1++;
			this.geometry = geometry;
			this.program = program;
			this.mode = mode;
			this.frustumCulled = frustumCulled;
			this.renderOrder = renderOrder;
			this.modelViewMatrix = new Mat4();
			this.normalMatrix = new Mat3();
			this.beforeRenderCallbacks = [];
			this.afterRenderCallbacks = [];
		}
		onBeforeRender(f) {
			this.beforeRenderCallbacks.push(f);
			return this;
		}
		onAfterRender(f) {
			this.afterRenderCallbacks.push(f);
			return this;
		}
		draw({ camera } = {}) {
			if (camera) {
				if (!this.program.uniforms.modelMatrix) Object.assign(this.program.uniforms, {
					modelMatrix: { value: null },
					viewMatrix: { value: null },
					modelViewMatrix: { value: null },
					normalMatrix: { value: null },
					projectionMatrix: { value: null },
					cameraPosition: { value: null }
				});
				this.program.uniforms.projectionMatrix.value = camera.projectionMatrix;
				this.program.uniforms.cameraPosition.value = camera.worldPosition;
				this.program.uniforms.viewMatrix.value = camera.viewMatrix;
				this.modelViewMatrix.multiply(camera.viewMatrix, this.worldMatrix);
				this.normalMatrix.getNormalMatrix(this.modelViewMatrix);
				this.program.uniforms.modelMatrix.value = this.worldMatrix;
				this.program.uniforms.modelViewMatrix.value = this.modelViewMatrix;
				this.program.uniforms.normalMatrix.value = this.normalMatrix;
			}
			this.beforeRenderCallbacks.forEach((f) => f && f({
				mesh: this,
				camera
			}));
			let flipFaces = this.program.cullFace && this.worldMatrix.determinant() < 0;
			this.program.use({ flipFaces });
			this.geometry.draw({
				mode: this.mode,
				program: this.program
			});
			this.afterRenderCallbacks.forEach((f) => f && f({
				mesh: this,
				camera
			}));
		}
	};
	//#endregion
	//#region node_modules/ogl/src/core/Texture.js
	var emptyPixel = /* @__PURE__ */ new Uint8Array(4);
	function isPowerOf2(value) {
		return (value & value - 1) === 0;
	}
	var ID = 1;
	var Texture = class {
		constructor(gl, { image, target = gl.TEXTURE_2D, type = gl.UNSIGNED_BYTE, format = gl.RGBA, internalFormat = format, wrapS = gl.CLAMP_TO_EDGE, wrapT = gl.CLAMP_TO_EDGE, wrapR = gl.CLAMP_TO_EDGE, generateMipmaps = target === (gl.TEXTURE_2D || gl.TEXTURE_CUBE_MAP), minFilter = generateMipmaps ? gl.NEAREST_MIPMAP_LINEAR : gl.LINEAR, magFilter = gl.LINEAR, premultiplyAlpha = false, unpackAlignment = 4, flipY = target == (gl.TEXTURE_2D || gl.TEXTURE_3D) ? true : false, anisotropy = 0, level = 0, width, height = width, length = 1 } = {}) {
			this.gl = gl;
			this.id = ID++;
			this.image = image;
			this.target = target;
			this.type = type;
			this.format = format;
			this.internalFormat = internalFormat;
			this.minFilter = minFilter;
			this.magFilter = magFilter;
			this.wrapS = wrapS;
			this.wrapT = wrapT;
			this.wrapR = wrapR;
			this.generateMipmaps = generateMipmaps;
			this.premultiplyAlpha = premultiplyAlpha;
			this.unpackAlignment = unpackAlignment;
			this.flipY = flipY;
			this.anisotropy = Math.min(anisotropy, this.gl.renderer.parameters.maxAnisotropy);
			this.level = level;
			this.width = width;
			this.height = height;
			this.length = length;
			this.texture = this.gl.createTexture();
			this.store = { image: null };
			this.glState = this.gl.renderer.state;
			this.state = {};
			this.state.minFilter = this.gl.NEAREST_MIPMAP_LINEAR;
			this.state.magFilter = this.gl.LINEAR;
			this.state.wrapS = this.gl.REPEAT;
			this.state.wrapT = this.gl.REPEAT;
			this.state.anisotropy = 0;
		}
		bind() {
			if (this.glState.textureUnits[this.glState.activeTextureUnit] === this.id) return;
			this.gl.bindTexture(this.target, this.texture);
			this.glState.textureUnits[this.glState.activeTextureUnit] = this.id;
		}
		update(textureUnit = 0) {
			const needsUpdate = !(this.image === this.store.image && !this.needsUpdate);
			if (needsUpdate || this.glState.textureUnits[textureUnit] !== this.id) {
				this.gl.renderer.activeTexture(textureUnit);
				this.bind();
			}
			if (!needsUpdate) return;
			this.needsUpdate = false;
			if (this.flipY !== this.glState.flipY) {
				this.gl.pixelStorei(this.gl.UNPACK_FLIP_Y_WEBGL, this.flipY);
				this.glState.flipY = this.flipY;
			}
			if (this.premultiplyAlpha !== this.glState.premultiplyAlpha) {
				this.gl.pixelStorei(this.gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, this.premultiplyAlpha);
				this.glState.premultiplyAlpha = this.premultiplyAlpha;
			}
			if (this.unpackAlignment !== this.glState.unpackAlignment) {
				this.gl.pixelStorei(this.gl.UNPACK_ALIGNMENT, this.unpackAlignment);
				this.glState.unpackAlignment = this.unpackAlignment;
			}
			if (this.minFilter !== this.state.minFilter) {
				this.gl.texParameteri(this.target, this.gl.TEXTURE_MIN_FILTER, this.minFilter);
				this.state.minFilter = this.minFilter;
			}
			if (this.magFilter !== this.state.magFilter) {
				this.gl.texParameteri(this.target, this.gl.TEXTURE_MAG_FILTER, this.magFilter);
				this.state.magFilter = this.magFilter;
			}
			if (this.wrapS !== this.state.wrapS) {
				this.gl.texParameteri(this.target, this.gl.TEXTURE_WRAP_S, this.wrapS);
				this.state.wrapS = this.wrapS;
			}
			if (this.wrapT !== this.state.wrapT) {
				this.gl.texParameteri(this.target, this.gl.TEXTURE_WRAP_T, this.wrapT);
				this.state.wrapT = this.wrapT;
			}
			if (this.wrapR !== this.state.wrapR) {
				this.gl.texParameteri(this.target, this.gl.TEXTURE_WRAP_R, this.wrapR);
				this.state.wrapR = this.wrapR;
			}
			if (this.anisotropy && this.anisotropy !== this.state.anisotropy) {
				this.gl.texParameterf(this.target, this.gl.renderer.getExtension("EXT_texture_filter_anisotropic").TEXTURE_MAX_ANISOTROPY_EXT, this.anisotropy);
				this.state.anisotropy = this.anisotropy;
			}
			if (this.image) {
				if (this.image.width) {
					this.width = this.image.width;
					this.height = this.image.height;
				}
				if (this.target === this.gl.TEXTURE_CUBE_MAP) for (let i = 0; i < 6; i++) this.gl.texImage2D(this.gl.TEXTURE_CUBE_MAP_POSITIVE_X + i, this.level, this.internalFormat, this.format, this.type, this.image[i]);
				else if (ArrayBuffer.isView(this.image)) {
					if (this.target === this.gl.TEXTURE_2D) this.gl.texImage2D(this.target, this.level, this.internalFormat, this.width, this.height, 0, this.format, this.type, this.image);
					else if (this.target === this.gl.TEXTURE_2D_ARRAY || this.target === this.gl.TEXTURE_3D) this.gl.texImage3D(this.target, this.level, this.internalFormat, this.width, this.height, this.length, 0, this.format, this.type, this.image);
				} else if (this.image.isCompressedTexture) for (let level = 0; level < this.image.length; level++) this.gl.compressedTexImage2D(this.target, level, this.internalFormat, this.image[level].width, this.image[level].height, 0, this.image[level].data);
				else if (this.target === this.gl.TEXTURE_2D) this.gl.texImage2D(this.target, this.level, this.internalFormat, this.format, this.type, this.image);
				else this.gl.texImage3D(this.target, this.level, this.internalFormat, this.width, this.height, this.length, 0, this.format, this.type, this.image);
				if (this.generateMipmaps) {
					if (!this.gl.renderer.isWebgl2 && (!isPowerOf2(this.image.width) || !isPowerOf2(this.image.height))) {
						this.generateMipmaps = false;
						this.wrapS = this.wrapT = this.gl.CLAMP_TO_EDGE;
						this.minFilter = this.gl.LINEAR;
					} else this.gl.generateMipmap(this.target);
				}
				this.onUpdate && this.onUpdate();
			} else if (this.target === this.gl.TEXTURE_CUBE_MAP) for (let i = 0; i < 6; i++) this.gl.texImage2D(this.gl.TEXTURE_CUBE_MAP_POSITIVE_X + i, 0, this.gl.RGBA, 1, 1, 0, this.gl.RGBA, this.gl.UNSIGNED_BYTE, emptyPixel);
			else if (this.width) {
				if (this.target === this.gl.TEXTURE_2D) this.gl.texImage2D(this.target, this.level, this.internalFormat, this.width, this.height, 0, this.format, this.type, null);
				else this.gl.texImage3D(this.target, this.level, this.internalFormat, this.width, this.height, this.length, 0, this.format, this.type, null);
			} else this.gl.texImage2D(this.target, 0, this.gl.RGBA, 1, 1, 0, this.gl.RGBA, this.gl.UNSIGNED_BYTE, emptyPixel);
			this.store.image = this.image;
		}
	};
	//#endregion
	//#region node_modules/ogl/src/core/RenderTarget.js
	var RenderTarget = class {
		constructor(gl, { width = gl.canvas.width, height = gl.canvas.height, target = gl.FRAMEBUFFER, color = 1, depth = true, stencil = false, depthTexture = false, wrapS = gl.CLAMP_TO_EDGE, wrapT = gl.CLAMP_TO_EDGE, wrapR = gl.CLAMP_TO_EDGE, minFilter = gl.LINEAR, magFilter = minFilter, type = gl.UNSIGNED_BYTE, format = gl.RGBA, internalFormat = format, unpackAlignment, premultiplyAlpha } = {}) {
			this.gl = gl;
			this.width = width;
			this.height = height;
			this.depth = depth;
			this.stencil = stencil;
			this.buffer = this.gl.createFramebuffer();
			this.target = target;
			this.gl.renderer.bindFramebuffer(this);
			this.textures = [];
			const drawBuffers = [];
			for (let i = 0; i < color; i++) {
				this.textures.push(new Texture(gl, {
					width,
					height,
					wrapS,
					wrapT,
					wrapR,
					minFilter,
					magFilter,
					type,
					format,
					internalFormat,
					unpackAlignment,
					premultiplyAlpha,
					flipY: false,
					generateMipmaps: false
				}));
				this.textures[i].update();
				this.gl.framebufferTexture2D(this.target, this.gl.COLOR_ATTACHMENT0 + i, this.gl.TEXTURE_2D, this.textures[i].texture, 0);
				drawBuffers.push(this.gl.COLOR_ATTACHMENT0 + i);
			}
			if (drawBuffers.length > 1) this.gl.renderer.drawBuffers(drawBuffers);
			this.texture = this.textures[0];
			if (depthTexture && (this.gl.renderer.isWebgl2 || this.gl.renderer.getExtension("WEBGL_depth_texture"))) {
				this.depthTexture = new Texture(gl, {
					width,
					height,
					minFilter: this.gl.NEAREST,
					magFilter: this.gl.NEAREST,
					format: this.stencil ? this.gl.DEPTH_STENCIL : this.gl.DEPTH_COMPONENT,
					internalFormat: gl.renderer.isWebgl2 ? this.stencil ? this.gl.DEPTH24_STENCIL8 : this.gl.DEPTH_COMPONENT16 : this.gl.DEPTH_COMPONENT,
					type: this.stencil ? this.gl.UNSIGNED_INT_24_8 : this.gl.UNSIGNED_INT
				});
				this.depthTexture.update();
				this.gl.framebufferTexture2D(this.target, this.stencil ? this.gl.DEPTH_STENCIL_ATTACHMENT : this.gl.DEPTH_ATTACHMENT, this.gl.TEXTURE_2D, this.depthTexture.texture, 0);
			} else {
				if (depth && !stencil) {
					this.depthBuffer = this.gl.createRenderbuffer();
					this.gl.bindRenderbuffer(this.gl.RENDERBUFFER, this.depthBuffer);
					this.gl.renderbufferStorage(this.gl.RENDERBUFFER, this.gl.DEPTH_COMPONENT16, width, height);
					this.gl.framebufferRenderbuffer(this.target, this.gl.DEPTH_ATTACHMENT, this.gl.RENDERBUFFER, this.depthBuffer);
				}
				if (stencil && !depth) {
					this.stencilBuffer = this.gl.createRenderbuffer();
					this.gl.bindRenderbuffer(this.gl.RENDERBUFFER, this.stencilBuffer);
					this.gl.renderbufferStorage(this.gl.RENDERBUFFER, this.gl.STENCIL_INDEX8, width, height);
					this.gl.framebufferRenderbuffer(this.target, this.gl.STENCIL_ATTACHMENT, this.gl.RENDERBUFFER, this.stencilBuffer);
				}
				if (depth && stencil) {
					this.depthStencilBuffer = this.gl.createRenderbuffer();
					this.gl.bindRenderbuffer(this.gl.RENDERBUFFER, this.depthStencilBuffer);
					this.gl.renderbufferStorage(this.gl.RENDERBUFFER, this.gl.DEPTH_STENCIL, width, height);
					this.gl.framebufferRenderbuffer(this.target, this.gl.DEPTH_STENCIL_ATTACHMENT, this.gl.RENDERBUFFER, this.depthStencilBuffer);
				}
			}
			this.gl.renderer.bindFramebuffer({ target: this.target });
		}
		setSize(width, height) {
			if (this.width === width && this.height === height) return;
			this.width = width;
			this.height = height;
			this.gl.renderer.bindFramebuffer(this);
			for (let i = 0; i < this.textures.length; i++) {
				this.textures[i].width = width;
				this.textures[i].height = height;
				this.textures[i].needsUpdate = true;
				this.textures[i].update();
				this.gl.framebufferTexture2D(this.target, this.gl.COLOR_ATTACHMENT0 + i, this.gl.TEXTURE_2D, this.textures[i].texture, 0);
			}
			if (this.depthTexture) {
				this.depthTexture.width = width;
				this.depthTexture.height = height;
				this.depthTexture.needsUpdate = true;
				this.depthTexture.update();
				this.gl.framebufferTexture2D(this.target, this.gl.DEPTH_ATTACHMENT, this.gl.TEXTURE_2D, this.depthTexture.texture, 0);
			} else {
				if (this.depthBuffer) {
					this.gl.bindRenderbuffer(this.gl.RENDERBUFFER, this.depthBuffer);
					this.gl.renderbufferStorage(this.gl.RENDERBUFFER, this.gl.DEPTH_COMPONENT16, width, height);
				}
				if (this.stencilBuffer) {
					this.gl.bindRenderbuffer(this.gl.RENDERBUFFER, this.stencilBuffer);
					this.gl.renderbufferStorage(this.gl.RENDERBUFFER, this.gl.STENCIL_INDEX8, width, height);
				}
				if (this.depthStencilBuffer) {
					this.gl.bindRenderbuffer(this.gl.RENDERBUFFER, this.depthStencilBuffer);
					this.gl.renderbufferStorage(this.gl.RENDERBUFFER, this.gl.DEPTH_STENCIL, width, height);
				}
			}
			this.gl.renderer.bindFramebuffer({ target: this.target });
		}
	};
	//#endregion
	//#region node_modules/ogl/src/extras/Triangle.js
	var Triangle = class extends Geometry {
		constructor(gl, { attributes = {} } = {}) {
			Object.assign(attributes, {
				position: {
					size: 2,
					data: new Float32Array([
						-1,
						-1,
						3,
						-1,
						-1,
						3
					])
				},
				uv: {
					size: 2,
					data: new Float32Array([
						0,
						0,
						2,
						0,
						0,
						2
					])
				}
			});
			super(gl, attributes);
		}
	};
	//#endregion
	//#region packages/touch-effect/src/unity-runtime/assets/FX_TEX_Circle_01.png
	var FX_TEX_Circle_01_default = "data:image/png;base64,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ddfxm9/8hlWrVgHgMpc9GwYGBrjkkku44IILWLt2LVu2bGHbtm309/djrWUSwP8iA/D/wfDwMLt372bbtm0kHnvsMS6//HISExMTALjMZU/HxMQEd955J+effz633norO3fuJLFjxw4GBwepVqsA/K8zAP9fFAoFdu3axc6dO0ncfffdXHPNNVxxxRWsXbsWAJe57KnasGED9913HzfeeCOPPfYYO3bsoLe3l6GhIaIoAuD/AwPw/0kURezatYs9e/awceNGHnroIa6//npuvvlm1q5dC4DLXPZkjI6Octlll3H++edz6623snXrVrZs2cKOHTuYmJgA4P8TA/D/0cjICIODg2zdupW7776ba665hr///e/ccsstFAoFAFzmssezc+dOLrvsMv7+97/z6KOPsnHjRnp7exkZGaFcLhNFEQD/nxiA/69GRkbYs2cPAwMDbN26lYceeoiLLrqI66+/nj179gDgMpft7cEHH+Tiiy/myiuvZMOGDWzdupUtW7awY8cOJiYmAPj/yAD8f1SpVEgUCgX27NnD9u3bWbduHatWreJvf/sbv/71r3n00UeZmJgAwGUuGxwc5O9//zsXXngh1157LevXr2f79u3s2LGD0dFRAFSVSQD/nxiA/+8qlQr9/f1s27aN3t5eNmzYwH333cdf//pXbrzxRgYGBgBwmWsKhQK7d+/m73//O9dddx333XcfmzdvZvv27ezatYuxsTHCMERVAfj/ygC4IIoiBgYG6O3tJbFlyxYeffRRrrvuOv7whz+wbds2KpUKAC77/y6KIvr6+rj77rv58Y9/zM0338yjjz7Ktm3bSAwODlKpVIjjGFUF4P8zA+CSgYEBent72bFjB48++igPPvgg9913H7/97W+57rrr6O3tBcBl/1+Njo6yZs0a/vSnP3HRRRdx3333sX79erZv305fXx9jY2NUKhUAXGEAXDMxMcHAwAC9vb1s2LCBBx98kFtuuYW//OUv/PGPf+SOO+4AwGX/3+zevZtLL72UX//619x+++089thj7Nq1i+3bt9PX18fQ0BBRFAHgEgPgoiiKGBkZYWBggN7eXrZt20bi/vvv57LLLuPvf/8727Ztw1oLgMv+lxUKBW677TZ+/OMfc+WVV/Loo4+yefNmdu/eTWLXrl0UCgUAXGQAXCIi1KpUKoyMjLB79262bdvG6tWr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";
	//#endregion
	//#region packages/touch-effect/src/unity-runtime/assets/FX_TEX_Grad_Ring3.png
	var FX_TEX_Grad_Ring3_default = "data:image/png;base64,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lQTgAQZQwAIkAAFURBQAsIACIiIAJAABPFUVwACSAAAM4AMGEFW1AAlAEkAEMElEEBGrqqiqiAiAAAZQETEigqqiqj4AIACABQAUMAlVNaoaA+xNVQEEQFVjAMACAvhADCiAiFgRAQAwgAdYwAMALGAAAUiIiAAGIAHEAICKiACqqqiqAQRQwAMMoACqCqCqiogIIACTAAvoJCBWVauqCpAARFVJAIiIBQRARJgkIhaQBEAC0ARgRUQMQAKwAEAMaAIAsIACFiAB2ARALUASgAIAClhAAAuYBABgAAsASAIgoaoWEMACAAIAKACggAAAMQCggEwCLCAAgAAAFmASEAMAAigAIAmASYAAChiABCAAgAICAAhgAAEAJAF4AAlAAZMALCCAAiQAq6oWMACAAQQAMAAJVfUAAFFVDwAwAIACTAI8AMAAPgBgAAEsYAAFIsCoqgUE0ATgq6oCTFJVKyIGEMACAlgAIAJIAAqQADQBAFhAAAuQAAQgAUgCABDAAtQCYgBVjQGeCGABDzCAAAYAUCAGLOABTAIsoACAAAaIARKAB5AAJAFoAgDwAAALCMAkEbEAgAIGQFUVYBIggCcikgB4PCJiARKAAiQAAXQSIIACBsAACgAIAGAAAAF4PIABFBAAQAAFAARgEiAJQAESgAUEsIAmAAAREQMoQC1AARJADAAIAGASgAIW8ABNAEwCDGBV1QIeoIAFBLBADAhAAhAAwAIKeACAAQAkAQQAgAIkAA8AiAEBFJAEAOABIiIeIJNEJABIAAr4gAcoYBIACUAAAAEU8AABDEACsIAHAAhgAAsI4AEABvAAEREPAJAEgIh4ImIABUREfFVVQAEDCOAlgAAQwCQASQAG8AAmAR4gCSACfMADSAAGADCAJgABADwAERFVVUABEoBMAjzAAACaAAQA8AADaAIAMAAJQAAFACxgABERAUgAoqoWAPAAARSwCUABCyjA3gALkAAMoACAADEgCYCEqqqICAAgquoBJAABmARYgARgAAADkDCAAZgEWEAABZgEGMACAAYAEEABEoAmAAAFJAEoIAmASYBJACQAATQBAAjAJMADAAzAJEAATaiqBQwAIAlAAQuQADwRMYAAFlAAQACjqjHAJEABARSIAQALAAigAIACBkBVBQAQgARgAVFVA9gEYABExAMMAKAAgAAG0ARgAACZBHiAAUgAMWABEoAmAAsYIAaoBXgAgAFigEmAAhYQVY0AAQAEsIAAJAALeIBJAAoAKCAAkwAPIKGqFhDAByyggAUUsAAJQBKAByhgAQN4ImIAEoAAAAYAsIBOAgSwgAAAFgBQwCYAA8gkAMAA1AI0ISICAMSATAIMIACAAACqqgYAEEABAE0AApAAPABAAQAVEVFVBQQgoaoGALCAAAAGABAAQAEABUgYEVEAQAESgAUALGAAASxgVJUEgKqqqgrAJBERQAEBrKoCAChgAfYGGABARcQAmlBVUVUAkxCRWEQALEACEABAABURA5AAFACQBGBEBBFRQIAY8AADCKAiIiLiAQKgqgooYAARER9QQABUVVUVwAIAsap6gAAWABAAQABPRAQwgIoIgAAKGBExgKgqCcAACghgVdUCRkRIqGokIiIiRkRIAAawAAlAAFVVUVUPEMAAJAADAJgEICLiqWoMGCAATAIQwACICIAAJAAfUFWNVNVTVQOgqgACKADgARYQIBYRAEREAAPI3gBU1YqIikisqqKqBgCQBGAACyAinogIACAJAEABVJUEACCAmaSqTAIUIKGqAAZgEmAASQCIiBERAAAFLKCAAIgIgIiIAiQAUVUrIgZgEiAACUBFBFUFUBEhISIqIlZEUFUAEoACVlVFVVFVAUgACoiqYgABAAQAkASggKiqBXgigAAKSAIgARgRMQCAAAAxQAKwgAAKCACgqioAgAUUIAEIAGASgAAACgAYQAASgAAACggAYAEBADyASYABABSIAQABDKCAAQAMoACAAgYAEABAE4BMAizgAQawImIBDyABGEABAAUM4AEKeIABPBERgARgEgCABQAMoIAFAARQVRVAAAsAeIAAABFAAvABAyAiBiABqIgIQAKwgAEsoABABIiIeIAFAKyIeACTAA8wAIAHICJGVWMAwAAeoAC1AAU8AEABAJsATAIAUMACJAAFBDAAIuIBNgEACABgRcQDSAACWEAAagEWoBZgE4ABAEwCEIAEIAkAQAEREaOqCihAArAACUAAAAOQABQQwACIiAAkAAGMiChALcAAClgDAFiABKAJAEBFRAABDKAAk0TEAJoASAAKCAAgqhoDApAAPFUVEVFAEoAmAAABUFUBAAwAYAEDAChAApAEAGATgABMAgxALSAGAAzgAQIYQAAADyABWEAAgBhQwAAABhAAQAAPAJBJgJcAFIgBAwBYQAESgAUMAGABAAMAKCCABwgA4ImIB8SASQAe4AMGAJBJgBURHwCwgCQAAAEUABDAAgbwAAsYAMAAAAKYBABgAEkAnoh4AIAPAFhAABKAAgYAMICIiA8ARIAFTAKwqqqAAB5gAQEMQAIQgAQggCYAEoABZBIA4AEGABAAQAAFJAEAGIBJgFVVBQwAIAAJwAMEUEAABUgABiABKEACUADAAgACAAhALcACqKoAkgAsgKpawAAAClhVFYBJqmoAEoAxAIABqAXIJEAB9qaqFhAAQAADUEtEDEACEMCKiAIkAAUABACwgAAAAgBYQAASgAICAEgCYG+AAgAKCKCAABYAsACAAjFgAU0AkhARD2AS4AEKkAAsACAJgISIWMAkAAFIAAIoAOABJAAD+IACAAbQBGABA1iABGCACADwAAAFBLAAgAGYBHiqGgHsDTAAgAUUMIACFmASoACAB0gC8AABfMACqKoFLKCAAAYgAVjAABYQgEmABQzgAwKoqqqICBADAB4AEAMG8FTVAgoAKEACMAAJQAEmATYBeACABQwggAUUYBJgAQAjIgJYgAQgAIBNAAIAKGATAJMAUVULMAkQAEAAAAEANAFQC7AAgFFVKyIGsACAAQRgEiAiYgEmGVW1AJMAo6oATAIEAFARQUQUQEQkAQigCQBAAQAFABQQQAH2BsgkVTWAFREjIiIiAAagFmAB9gYYQAEBDKCAAAoYQAEvATAJMICqqgUEABBVjVVVAAEUABAgBgQwgAUEQFVVRBRARBSwAIAFDKCAAJ6IxKoqgAEArKoKYETEiIgAJIAYADAAkwADAAhgVNUCAgAIAGBERETEikgACOADJAADAPgACVVFVRUAEABVNQCAAKiqBSyAqqKqFjCAFREDCAAggAVUVUkAFhAgBkRVVVVjwCSAGAAwImJUVQEfUAARERHxAQvEImJERFRVVVUAA/iAAgCiqlZVSQCICIAAMYCqAsQAImJERAABABQwQAwAiIh4AIAAiAiqiqoaVRUAQAFJACQAAVREAAAMgIgYwAAkAAUAFCAhIgBGRBQwqmoTgFFVAAALAIiIICKSAEgACiAi1gDUUlUFmARYAEABAwAIYAEATQACMAlQQAAAAQBMAmBvgCYAKyIGsIACBtAEYAEBDCAAgAAAFiABWEABEoAmAAsAWEAAD9AEAGASqqqAAgIYETEAgAdYAMADFAAwAAkREcAAJABJAAYAUEAAAAOoqlqAfQEEMAAJQAEAAZgEGEAAAwAYgASggCQAJgEKAHiAABYAEMACABZgXwCTAEgAAlhAAETEAAAqIgYgAZgEIIAHAFjAAywA4AEGUEASAIAAJFQ1BgAkAVjABwBsAgBQVY0BA0gCANAEYFQ1BjzAAApQS1UVABAAQBMAQAxYQAADICIxACAAgAAWYBJgAAALkAAsoIAAAAp4AAlAAAXYm4goIIABABQAUIBJgAAWwAAGAFCAhIgYAEAAAAVIqKoFAAwgAIBOAiQBMAlQwCYAVNUAAJIAFAAQwAAABhDAApIASAAxIABADAD4gAcoIAkAQAAAA0gCAIgBAEkATBIRDzAAgAFIAAoYQAAFACQBGEASAEAAeIACFhDAAh5gAQABAASwgAEAFAAQQAEPkARgAQALBIACHgAggAUEUABAEoACAWAAARQwtQABfEBExAMMIIAPGEABkwA8EfEALwEIAGAABSQBGMACZhKAqhoAwCQAAQA8QAELACggAIACAAogIh5gEoAFPABAVNUHSABGRAQAsACqagABPEABAAsowCRAAQEAFJBJgALUAkREFABQwAAACgAIAKCABQAUIAGYBAAgAIACAgAIoICoqgVIAJoABCABKACgCQDAABYwCQOQAAxAAlBVVVW1AAlAAAsIAGABBQQwAIAAFiABKAAgCcAAAKqqAijAvgAWIAFYQAADAAhALcAmABKAJAADAAhgAA8QwAMALAAggAEEYBKgAIAFDGABAAUEsACTVDUGACwQAZIASAAG8AEDAHiAAgAWQFUVsACAABHgAwACAPiABQxgAUkAJAADACgQAAAxEAECGIAEEAEAmgCYBBggAgQwAIACMUAtwCQADzCAAgAGUMBOAiQBAIiIGMACTAIUMIACAAoAKICqKiAJwAA2AZAAJAGQACwgACJiAQEUEADAAB5gAABJAIiIAUgACgAYQAGTADQBoKoeIIACAJIAACQBGADAACQABSwAoACAAiQABdgbIKpqADsJkEmAAgAWMIAAGBFRAEAARARARUREBABAARIiAqCAAURVNQEIAGAAAAFQVQVIAKqqKiIkREQBAAOQEBEACxhAVZUEoAAJQACrqgAGABDAU1USAAlAAQALxACAArGqxqpqVFUBBWIRsYACACIiAFZVjapaVRVAAAOoiBgRAbAAgAAGEABVVVUFMIAHAFhVlYSIqIiIqhpVBVAR8QAPMACAD0SABRQAsIBRVQADaAIQVVXAAAKYSQAJVQWIVFUAAA8A8AADoKoAAihgACsiHgAggAcIYBMAgAVQ1VhVraoaAMACRkQAAIyIxIAFSKiqAiYBCOCpqiSAWERERDyASYAFFLCAARAREkCsqhYAMICfEBEREVTVqKoAChhAEqoKEAMCAEgCUBExgAICoKoxIIBNAIiIAIgIAIAkAAUEAFCAhKoKYAEAC2gCAJAEgKqqqgpAAlARMQkRAbAJAMAAAihgAVVVAyhAAogBDEACsACTAAsIYAASgAEkAdgEgIgIAKAJgEmAAgAKCKAJAEAABQQgAVjAABYAUEAA/hVAARKAAgBmEiCABUgAHqCATAIMAKAJwKqqBxhAEwCABxjAAgABAKCABRQwCYBJgAUQEQsYAFU1ImIBEkAMCKAJwAIe4AMAFjAAQKyqEaAAgCciRlUjAEABEoAAJFTVB1BVBUioagyQAAwAYBKAAiQABWJVjQEfEBExIuIDiIgvIgawAIAPWMAAiIgFAAwQq6oFDGATAIAAAKqqPsAkwAMADADgqaoCAAKQAAQAiAESgAAACgB4ACLiARaIVdUDLKAJAEAACwAoIIAHUAuIAQEUIAFIArCAJgASgKiqBwAYVTWq6gEkAAuIiAigAAlAAAAFjIiYBGAACyiAqhqABCAAgAIGUAMIYAEFmAQYAMACAgAoYAEAA0hCVTUBMAlQQAADkABURAwgAJMABUgAAigggEkACgBYAFU1gNQCABQwIuIBJABNABYAUMCoqg8AWEABAAMIYAASgBGRGLCAAB4ggAUAPEAABQQwgCQAAE0AApgEIKpqAAABPFX1AAADCGABkwAAFAAQwAAKAHgiEgAGIAGIiPiAAXwgAgzgAwYQwAIqIgYwgIiIB5gEQAIQwAIeACCAAQIR8QAFPEBVVQFNAAIEgCQADxDAqKpRVQ8QwBcRAwAI4AFSS0QsQAKQBOABCgDEgAWoBRgAQABNAAACAAgAYAEAA3gAkwAFDCAACUAAJgECAAgAIJMAmwAADCAJgARgAVRVABIiEgMkAEmoqgKSAABUVS2gAAlVVQDAAABGRCyAiFiABCCABTAAgEkAJAADACggCQBAEgCABQAUQEQMACAAgACaUFUFBEBVVVUtAKAAgAJMAiQBWBExCYBJIhID7A0wAKoaAwKQADQBkFBVAZgESAKwAIAFPEABAQwAYABUNQYAdBJAQkQMAKAAkwBNABYgAcQAgAUMAKAAgAEAvARgAAsIYAEDACggAIAREQNQCzAACUASgA+QUNUIEFW1QAQoQAJQwANQ1RgQACACSAARICIigEmoqgViwAACWEASACJiAQALkAAMYAEBmKSqoqoGYBIQAwYgARhV9QAAAwAoIAB7ExED2ASgAAlAAVFVDwAwQAwAGABAACYBAgAoAKAACcAAAAJYgASgAIABrIhYQAFU1QMAFLCAiogBACwAIACAAKiqBXgyAAUMgAEUALAAtQBRVQVsAmASYAAREQEUsACAAgACWBExIiIAgIiISQACGICEqqKqCgiggAUMYBOAAkZVUVUBEBEAVJWEqlrAiogHKAAggAdIAkBEEBEVEQsYETEAgFFVAANYQAALiIggIhZARAzgA0ZVraoCAAhgARKAAAoIoICXAAwggKeqiIgREUTEAgJ4AAkgAqyqoqoGEMCoaqyqIiIAMaCqCmASgAVQVRKAABYwIqIiEomIqCoiklJVFREf8AEDCGAAASyAiASAAgIYVbWAAiQAAQBiETEJQAEBfFVVABFRwAAACoiIGMACClgAERHAAgAKWEASgAEkAXgiAmBVFVW1gC8iApBQVQVEVUkAVkQ8AMAD4oSIqIhYQFUVQAEAVVULCEACsIAkAA+QBEACUIAEEANMAjxVVRFBRDzAqKqICCJiARKAARRARBQAMICKCACAFREjIgoAWEAAAEkA7E1VMQCAAAYAsAkAQAAAAQxgAQFsAkBVVUQEMACAAAAxgKrGAJNUNVZVBQAsAKAACcACAhjAAiQAAwCoiBiABGBFxAICABhAARKABRTwAAAPiAEBDCAAgAIkVNUCCgAYgAQggAVIAAIYQAEBFDCAlwAsgIgYQAAAARQQIBYRAQBigASggAUAPMCIiAUAFADwAAN4quoBApAALGAAAAVIAAYQAFX1ARKAAqiqVdUIUMACAAqQACJAEoAVEQMIYACAGPAAH7CASQCSADxAVNUHSACSABARAwjAJMAAHgAgAIBVVQUAFGASICKiIhIDAihgAAAFSACSAAAUEBHxAAMwCVAAQAESgAICGABAAQsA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ABAAwBMRBQQAEIAEIIBJABYQERFAAAABFPAACwBEAJNExAO8BAAggAUABPAASQCeiCgAoIAHKCCAEREPQFUtoACqGgACxEAACACggAEkARhAACMiASCABwgAYABVVaOqPiCAAQQwgA8IgKoaACAASIiIAAoAeAlARMSqqgACGEAAAwAYABExgAEUIAFYwIiIAQSwAIACqKoCAH4CkISIWMBLAJJQ1RhQAEBVVQEDCGAAAZgkIh5AAjCAAAYAUAARMQCAAACaAAAMIIACRkQMIIABAAQAUIBJgAUMoACTVFUABQAUMIAYgL0BqqoWAPAAAagFGIBaImIBBQxgAQFURASwCQBAAQALGABAAQEsoACTAANIAlBVtYAmACsiCpAAPADATBIRDwAQIAYMEAMCGEAAAAUsIACAJIAYEEABARSwAICqqqiqAQSIAZsASAAKWMAAMgkAMIBMAgzgJQABjKpaAEABARQQwABMAgSwquoBAphJAICvqhGAiBhAJqmqAQxgAYAgAQB4gAEABACwgAIABrCAARARTQAGAFDAJgAFEBEFAGIAwAI+oABADCggAIAkACYBkgB8QAASgAAAHiCqqoACMglQEREAIE4AADEAoAkAQAGZBJAABFAAVY0BAAOIqlpAAANYwADUUlUFmAQIwCRAAQGYBFjAAJoASIiIAAACkAAEYBIgAJMANYACTBIRACMiBjCA1gIABLAAkwADoKoCABjAAkwCjKoKIACAARQwgAAKABjAAgAKAAhgREQSgAAABlARQUQUQEQQERURAKuqqqoxQAKwgAeIiIiIKKCqCuABqCoAIhIDHkBCVVFVATxAAF9ESIiIAgIA+IARERERAEmIiAFQVVTViogVEYAIEFVVwKhqDHiAiIgPxICoqgUMIACqiqrGAAlVRUSsiJAASAACRACAAAYQERERsSICYFTVAqKqkapawAAWQFUVUEAAIyIBoAAiYkSEBGASgAICeIAARkQ8ETGqKqoKIAkgUFUFAAzgA4iIAJ6IAGgC8AEBSAAxgIgYVUVVVVWNiACoiHgiYkREAANIQlUtAOCpqpcQEQMAKCCqSkJEJAEoICIiImIBACsiJAABEBEjIgAWALAJgAQgAIAFNCEiAJoALCAJAMCKCKpqVBUAQBKABVREAAQAkISIqIggIgooAKAAIiIGEIBagAIWiAGZBLA3VbWAANQCLGAAAUgAFlAAwAAW0AQgAJMAAwB4qmoBBQAEUIBJgAGYBCgAoIAkAAALGBHxAQUEUEASAICoagwAKGCAGADwABURA1ALEABAAR+IAAsAGEAAAA8AMIAHABjABwQwqhqJiAdYgEmAEZEAAFCAhIh4AICKiA8YwAMkAXgAgAF8AEABo6qiqh4gACJiAEQkAAxgAR8QwAAkAFHVCAAwAIAFAAwQAZIQEauqPiBABNgEYBIAqmoBT1UDAEATAIAAJAADxACTAAMAxACAAAAKAFhAAWoBBhBARSROADIJUEAAAAUAFGASIAnAA0gACgAoYAABDMAkQAAFDAAggAIAkgAsQAIwAAkRsYAAJAADSAJQVdVJAIAkABKAACQMQAJQgEmAJACbACQBxACABwgAoACAAdibqipAQkQ8AEABAwAoIJMAAJsAEBEDkAAU8AALCKAAgCRU1QIeIAlAAUTEAB6gqhoDClhAAFVVAQRQwIiIAAIYwANIAAZQwAIGkAQAIAkAwAMsIIAPGADAqqoBFLCAAAAWkISIBIACAgBYIAAEAFAAwAIAFlBAVDUGBACQBGAABSwAYIAAEMCIiAIGIAEYABERQAAFPBExAJMAA3iAJABPVQUAEEATqmpEJAYsYAAAD1BAABJABChgEgCAAhYAkATAJEAAAwCYBACggABMAgQAEEABCwAIgKp6QAwoQAJQQBKABUgAkgC0FsAkQAAABZgECICIGMACAAoI4AEWUMAATAIUIAHoJMAmAAWoBXgAgAICAAhgAQxgAQABACQBAGgCEEABq6oGAIgBJgE2ASgAYAASIiKAAKiqBZgEKACgAAnAAiYBoKoWALCAACQABQxAArAi4gExQAIQwAICWBHxEoABPEASImIBEoACAAoAxAAJQAEDeIBNAAACAHgAgEkAADFAArAAkwABADxAAAsAGEAAEoAFUFULCGASAIABJCEiBjAAkwALmARgARKAAKiqB6CqFiABCGAABQygAIAAJETEABYAMIAFJAF4AIACJAABUFULkAAUQEQMAGBU1QAWMAlAACYBHgDgAQAxQAKwACKiAAnAAAIACKCAAQAUoBbgAQIoAKCAAAaQBMAkQAAFBABQwAIKMAkwAAnAAgAGIAEoACAJQAELAFiAhKoaAEASgEkAJEREEgCABRSgFmAAMSICAKAACcACklBVUVUAVBUR8QAmiQiAAAZARARgkogAKMAkVVWABGAAUVVUVVSVBEBCRFREAAAMoAkAVQUAUICEqgJ4AAkRQUQ8VRVVNQBADADEgCYAIyIAiIgHkFBVBTxAAETEAwBiAFUlASgggAUAbEJVSQAAHuCLCCJiEoACNgGIiBggBjQhIgYAMIAVEU9VFQCwgAEUYBIQAwAKGMACAFZEPADAAioiiIgAJFTVU1VUVQELCKAJVQVQgISqKmAAAAsYEUFVY0BU1YiIJyIGMIAkRMQTEQAABUgAPoCIxAAJwAAKGIAEEKuqVVUAkwAUEBExIiKAB0gCQFVVVQEABADwAAEAREQs4AMCABgAwAAKWEAAVVVVVQOYBCAACUAAo6oAFhAAwAIkAAEAFDCAJAAAAUgABrCAUVVExCYAVNUCABZAVS0gAICKiFVVJgEKAFgAVVUDGABAAAALGIBJgAKIiAA2AXiAAgZgEiCATQBMAhQgISICKACgACKigIqIAQAUAFAAQAELkFBVAwBYAEABAKuqMQAgCUABgBggASgAIIABmKSqMWAAAWIAQAEBYsACBgAwgAU8gAQQAQoYABHxVNUCqGoECABgAQADAChgAUkAABbwAACjqjEgQAwYwALUAgQAEMACTAIUADAACUABAAOIiKiIWABAAAUQkRggAVgAwAJMAgRAVS1gARKAJgASqmoBAAVQVQtEAKpqAAGoBShAAjCABQBMAgBQAMACmgBERDzAAgqgqjGgAIAAXgJQIAYsoAAiooBJAAoIoACAAhYAUABVtQlAAAABSAACkAAEMACAAgA2AShAAjAAgAAGABAAQAADICIeIIAFFPAAAAUEIAEYgIQBAAQgAQhgARKAJABqATEggAJMAhRgb4ABSACSACwggKqqAUiIiAEALCCAAQQAEEABqQWYBMAkQAEmAR4A4AEKACgAoACAiIgBACzgAzEggAIkAAUMEAMGsIAAAAYgAQiAiBhARSQAACLAACQAAwAYQAEAA3gAgAIWMCIigAeoiHiAAgAyCSABCOADBhDAAxSIARKABRARARQgoaoG8AAfIAEYQAADWMADTAJQwIhIICIG8AABAAQAEAARMYAFPAARMQBADKCqHiCABQSwgAAAnoh4AIAFqAVoAhDAAAAWEEABRMQDDGCBOAGQAAwggAIkAAuQABQQgARgAAEMYEXEExEDMAmwAJMAARSwgCQAAANIAgCwAKpqAQALGEABARQA0ARgAQEMEAOIiAKqqgIwCRADWABAAJ4IYAAAA5AANAFQCzAACUAAACMiBgAQwABMAkRVLQAgAIACNgEIACCAJgABDKAAgAEEADAAgACaAABiwAMMQAJQwAIGkARgAAU8AEAAAAMAWIBagAeQACxALcACAAaIARKABQQA8AAmARYgISIGIAEIQC1AAQADAAhgAQUMEAECeACAAAqgqhZQVRUAEbGAAjEgquoBFhCABGCACBDABywAIAAJQAEPMIACJAADMAkQwAMEYBJgEoACAKKqFjAAgE0ATAIE0EmqqoACBkBVLRAD3iQAQAELCOABAAqQABRARAxgAQFIAAoYVbWqqoBJABYgAQhALcACAAYAEEABAAMgIgZQgAQgIiKAAgCSAAAEUICEqgrAJEAAC6gBDKBADAAYVUVVFTAiQgIAiAESgAEsYAAACxhVFcAAFkBVSQAAFtAEIAkAQETEioiKiAFsAjCqKoABPEAAABURREQABayqoqoCWBERQABUVROAFRFRVRIACUAAAJMALKAJABERwAIACniAAgYAEADAAAAWABDAAEwCVFWNqpIAPIAE4AGoqgViwACoqgU8QABU1aoqqmoBUVUAA5BQVU9VLWABUVUSgKgqgA9oAgBQwAMEMIAnIgAAAhjAAxSIAAMoYEVEAAsYQIFIVQEsEIsIAIAHiKpawAAAIiKoaqyqqKqIiAIxgIjEAAnAJlQVgISIAFgAQAEAC3iAAAZgkogAKACgImJExAMAYlWNE4ABPEATIiKAJAAAAQBURAygqhqrqlVVABURIyIqIjEAIACABygggKoqAIAAADYBAIiqAgBYABEBAFAAQAEBLACgAKqqqgrgiQgiIiKCiCgAoIABMAAJwACoqgUQEQEsACCqKqrqAQAKAIiqWkAAEoACAAawACIigAIACgAoACAAgCQAAAOQEBEDAGgCADCAAJpQVQEANAEAKGABARQAsEAsIh4AIIACFgCwgAICWABAARKAAAAKkAAMACAAgAEAFDCAAqiqAgYgAaiqxgCABWLAiogBACIAwAcAFDCABRARH6AWIIACBmCSiBhVVQAgAgSwAJMAFREDGIAEoIAFIkAAA5AAPEABEoACAlhVNYAATAIsYAAFPEABkwAQEQV8gISqegCASQBMAmKASYABBPAAAAUsACAJABExAIAAFgBQgATgAQoAGEAAEoAHxIAC1BIREREDSAKwgAEALKCAASwAoAAiIoABFAAwCcACJAAFqAUIACCAAgYAEFVVERGABGAAEoAAAAoAWAMIAKAAgACoqiYAVFVEREXEAgACkBARA5AALICqWgDAANQCBAAQwAIKSAJQAMACAKqqESAAgAAKAFhAAAMwCRBVtQCAARQwImIABXxVtYAFAATwAAAPYBIgAAlAAAAFBDCAACSAGDAAgAA+oICnqlZEBBDAAgIgIh4gAAnAAAACGEAAEoACFvAAAAEALGAAD4gBFREBAFREjKpagARgAAE8gH0BBDCTgACwIiIAgEkAAhgAwABeAlAAQAASgIiIACYBSAIwgAAAFiAhIjEAYAESgOwLoIBNAAowCRBAAUkATAJiQBIAQAxYQBKAAiSAGPAAA0gCsIAkAAAFAAQAEMAAAgAYAEAAEoAFBABQAEBU1QIAChgAQAASgALsTUQMwCTAAtQCBAAwBlCASSIiACIiCQARUQBVFUAAAAugqgoAmASAiBjAJgBUVQEmAQIoYAAACyjAvgAWEIBJgCYACwgAoIAREQ8AsIAREQEE8ABExANIADEgkwBUNQYMwN4ABQwAIAAJwABMAmIAwAKiqhYgASgggJkEeIAFSABeQkQEMACABUgAFjCAr6oRYAGTAAAE8FXViognIgZgEhADJIAYABARiQBU1QAAHqCAUVUFSAAR4AEAHgAggJkECAAQAwACkAAMQALwAAso4AFMAgxAQkQMAOABAAZQAMAAHmABTQAGsIABACQBsDcR8QAPAIgTALUATQAACgAoIACTAAsAWEATgAAWAFBVVVWNAQNYAEABC6iIGEABA1gAQAEDAAgAIAkAQAEmqaoCCpAAFABQgIQBLAAgAICKCKoKoIAAJEQEQAEADxAREUBVFcCKiKgqqmpUFQARASABCKAATwQQABExAIBVVQsIYAESgIhIDCAiRkQAYlUFEBFRIAYsgIjEAAnAAj6gCVVVwAAAApAANAFYVfUASQCIiIqIABZQVRVVBfAARERExIgIqmpFxEuICIBVVauqADGAqpIAABQAsACAD8QAgAUQESsiBhAAEQHwAAOoiABYABExgAcAeAAJwFNVAAMEgBERC4iqoqoeYEXEAB4gquqrqgACWMAkRERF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BAgAoAAJQAAABSQBABjAAgJ4gBGRACABKCCABwBIQkQEMIAFjIiIqloRMYAAASAikgIUEMAkAABPRHwRCQAREQOQAHxAAQE0AZAABAAQEfEAACMinogYwAI+YAABPADAAB4gAEAMKBADJiEiAhgAwAACABgAwAMUIAF4CUBFxAMADOABMQDgATFgARKAAgKwN8ACADYBAAgQAwYAsIAH2AQgAIAACgB4ALVERAABPFWNAQFIABYQETEAImImAQoAqIh4AAlAVVUBDxCAhAEEUIBJgAFIAAqQAAQA0ATAJEABEoAACgAIAOABKiICkAAUAFCASYAFFDAAgAcoYAEmAQpYVbUiYgBNAAAKAKiqeqrqAwAGIAFYwAACkAAswCQgBgBsAlDAAkwCBACQBGCBGAAQIAYsEAMABkBVPUAB9gUwAIACBrCADxgAwKqqBQA0ARjAAj4AoIABqCUiPiCTAIAIsACAAUgABhAAwAKIiAEALGAmAQAWYBKgAAlAEqoaAQJECUAmAQqQABTwAAWoBViASYABABQQgAQQAwAWEAAR8QALAHgAQAwAKEACUIC9AQYgAXiAAQAUALAAgAEADACgAIACAAaIAUTEAwAUIAGoiHiAAkwCFCChqhYgASggAIACJAABACyggAAYgFqAAhYAUFVVgEkiYgEATaiqApIAFCABKICqxgBADAigAJNU1QICkFBVA5gEYAEDWABVNaoqgAFIiAgJAEABDzCAAKgqACKiIuIDAgAIYFQVVVVVtQCqCuCLiIoIqiqABbyEqqqqWsACAgSAAD6AiIiqGlUVVSWhqqKqCqiqxoAFVERiQAALBICoqqgqgCciVlVRVVVVC/gAgFVVVNWICIAFDICIAAhgAUTEABGAqgYAqiqqagEmqaqoqgf4gAEEADBAlABiwCQARASABKCAFRFExAAWADCAp6oWMIAFEBEjIgL4gAFUVVVVUVVRVQMAGMACnoh4gAKiqgAAHhADAAp4gAEADCCAB1ALsCJiAGqJCCLiATIJIKGqsaqqqpIQEQABYkABAAGMqpIAABSwAIAAJAABLABggRhQgISIAFhAAfamqhZQETGAJgABFKAWICJiAAABVFUxgAJMAgQAUEBExAAkAJMAAGQSoAlAABKAARQwALUAAUxCRDxVVQBAAAUAFDCABailqgoAiKoqYABJALGqxgCTgFhVLQBgVTUGDGABAVREDAAgqhoDBrAAgAAKWMCIiAE0AVhAARKAmQSQEBEDCOADmgAECAABDBABAB4gAJMAA5AALEACEABAEqrqAQAKGMACJAAFLCAiYkTEA8wkETEAgAUATAKIAA8wAAnAJgAPAIgBAJMAAAwAIICKiA9YACAGBFAgAqglIgoACKBAAHiAJAADACjAJMACMaBADNgEQAJQAEAABZgExACAAJoAYgBAEgCTRCQGDKCAAAoIoKpqRcQATAIM4AEAkgAAPADAAwxALcADBGASIAkRMYAAAJoAABQQVbUAgKhqrKoKACgAIAZgXwABqAUowL4AAjAJsACABQBkEqCABVBVFREBBAAQAEAA9gVQgISIeIAFFKAWIACAJyICxIAABgDwAAUEYJKIGADAAKqqFiABWABAAAAPMIAFFIgBCwBYQFU1FhEBrIh4gAAAkgAM4AMGsCJiAAEMICJiREQABUgABiABeKpqAAU8AMACBhDAqKoBTAIQwANMArCAABYwAIAFFDBADAAEAIABAsAAAAEggAEABLCAAQRQAEAAAJMAfMAAJETEAEZVBQAQwAAxYAEDAMQiIoAA1AJMAvAAAQxgAQUEAFDAByQBKADgAwAmAUgCICEiPmAAVNUDLCCAB5AAVEQ8VbWABwAIYAEFACxgAAvEgACaAAAUoJaqKkAC0ARAArCAACQAUVULCACggADUAtQA1AIUYG+AAAACAAhALUABAAEMIIABADQBxAC1AAMwCRAAwAICoKoG0ISIeIAFSAAKMAkQgFqAlwBsAogBAAEsAGAADxCAvQEGEADAAAAWIAFIAgCIAR8QEfEAAUgAPgAQAxaIAAUsYAABDKCAqGoEAAhgAAFsAvABBQA8wAIGsIAATAKMiAjAJEABD0BEfEAAEoAHABjAAgAGALAJQAASgAUUADCAAgC+qlqABCCAASwgAICqagQgIgowCRDAAgACoKoWoBZgABJADJAATAJQgASgAIACAlALiAEPsAAJQAEmAQYAsIAAJAAVEQNYAEABAygAYAALAHiAAQAMIAB7ExEBAAQgoaoWADCABQAUQERERIyqKoCICMDeDEACUABVFVVFVRUwgCQAAE0ABhAAwKgqgCRUFQBAgFhEBCABiKoaAEABKyICxKqKqipgAQAFDABgRAQRMSIiAIABUFWrqgIIACAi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BDAAgAE0AQBYIAYsAGAAD2ASIAnAA0gAJgEoYAFJABZQABExgAAkAE0AFogBJgECGIBagE0AAFZVBQAQEfEADwBQwAMAbAJQwAMEoBYgCQBAEqrqAwA2AQBYgISqRgCABRARA8QACcADFPAAAyhgEgCTAAsYwANMLQAgBgzAvgACkAAEMIAHAEgCsACTAJMAACKABKAiYgASgBURD1CABCAJQAFPRAxAAjAAgAGoBfgJAMACAAoYgISIeIAAACIiHmABEoACBlCABOCJiA8AeACAACQAkwAABIgBAAMwCdAEAOCJiAUABCABWMAAApAADKCAACQABSQBkFBVCwAIgKpaABHxgBgAkARAArCAAgIwyQAkAAMAKGAAgDgBACgggAIxQAJQAMACCggAYCYBADGgCUAAEoACMUACUEAATQAAMgkAkAQA4AECACgAIACAJgASgJcAALwEoIABAExCVWNAAQAFmAR4gAFIADFggBgAiFU1BixgAEQkFhELmEmqaoEYADCqGgM+gKpawANIALGqWsAmAACbAASwAAkgBiLAAuwNsAC1AAVIAAqgqgYAsIABSAAGQEQ8gARgEwAJwABWVS3AEwEsYAAAAQAEsACABTyAWkAEGADAA0gAAlhVtQCTVDUGBPAABQAsABAnABIiEgMxYAAFABSIEwCAAiSAWFUVAPBU1QAKGICEiMQAk1RVRUQABUgACgigAKoaAxbQBCAJERGASSJiVFUTgAA6CfAAagECWEAMgKqiqjGAiBhAAQABDICqSgIAMIAACkgtEVFAAAVQVQAAARQQQBOAVVVJACRUFUABMwlQQBIiAhADFqAW4KmqAAAKAAigqhoDKiKxiAAAKEBCRBCRWEQs4KmqqCqAqKoAAAYAsIAAJAALkBARREQABSyAqnqqagBJAIiIARARJgFWREgAFkBEEBEjIh5gVJWEiNgEgKp6AIABBDCqalQVEbEiIgAJwADUAgQAsAAiYkUkBqyq2oSqAliABKAi4gEWUADAADYBGBExAKqqgAIeYAEACzBJVVFVC3hALCICUAuIAYAYMIAFABQAEADAiIgBSAAqIp6IGMACBgCwqiqq6gEACkSAp6pGVRERFREAUVUBPIAE4AEARkQMQEJELABgRQTAJAABAEREAFRVDRADiIgBFPAAIyIeYABUFVVVgEmAAgBWREREAABEVUVVVVVjAFUFMIAmAA9QAwgAIAAJVbUACUBVVQABmATEgAFQVU0ACgAoYAEmAQpIAgAQQBMiYlTVAiQAARQAsIACFhAAwANIAAqQAFREPABAAAAFjIgYQAAvAcSAJAASgAeoiMQACcAAJAALACgQAwACsDfAA0iISAyQAFREDAAgAIAFmASYBICqWsACABZgEmCAWEQsABABJAADkABigISICEAtwAAABrAACcAkAB+gFmABBQAEMIAAPqAAkwADAMQAgAUMAKAACcAAChhAABJADDAJ8AAmARYAiAESqmoBBQAsQC1AAIAYUFX1AAsAaAKQBABgEgAJVVXAAgAWUIAEIAAJwAIKMAlQQAAABUgAFhAAwAIAFlAREQBAAQGYBBjAAgCiqgogIkZERFUVQFUtIAlAAQygAJNUVUXEAwCMqhoRUUABJgEGUICEiAggAIACAAJYAMADLEACUEAAVDUWEQMAWFW1gAAWADAAkwAFBAAQQAEAUdUYEIAEIACqaoF4EmAATQAACsSATgLihIhYgEmAACQABZgEeIACEaAAgBGRGIgBq6oWsIAAJAABFACIAJsQEQEMEAMABrCAB1jAqKoBAEwCUMACBgCwgACoagwAxIBNqGqoqhZARCygqmoACwBEIqKABQxgAVQ1BkwCYBLgAQYgAVjAAyzgAwqQADyABCCATaiqBXQSwCQgBgAUsICnqgp4AIAVEQMIAGCAKAEoAKCqqoABEJEYIKGqFhBAARKABWJAAUREABKAACQAC1AL0ARAAhCASarqAQAGALAACcADRFUVoJaIGADAAgaQhIgIoKpqASMiAgAIAKAAgBjAiogAJAAFLCCAFRELkBARC7AvgAAKkAAEiAESQAwYQAEAAQAkAZAARESMqlrAAAoIYAAFSAAKAMQACSAWEQ9QAEABABURDwDwAACbAAAsQAIQVfUABUwCsAAJQAEmAR7AJMAmAA+wgAIABvAAJgERAOABCgAoIACAAAARAGAmARYAEIAEYBOqakTEAhEA4AMxYAASgEwSER8AsACqakQkAkgABlAAwAICGBHxgAiwAIACJIAIICEiPgBgAAt4AKpqgRggAShgAGoBHmAADwDwAAMIYABERAASgAGYBFgAwEsAACoiHmABAQAM4ImIBzAJMKqqAAlAVFUBAwAoIACTAAMwCTCAAgCaACwAYAGAGABQAFVVQAFERAAAARRgEmAAARQgISIeIIBVVQXYG6AGAFARUQAREQBAAQABEBEAUVUAAQBEREgAFkBVAQwgAJMAAVBVACYBKiIAJEREAUQEQACAGFAAVQUQgISISEJVUVUPiAEFSIgIIqJADAAo4AEkVBXAACQAIyKxiJBQ1RgwIkICEIBJqhoDTFJVBQwQA6gqqmoTIhKLiCciAABGVQEU8ABVVQsoQEJVUVUBAKyIqIgAmISqxiJCQkSMqgJEqmpFxACoKqoqqoqIGABAAQAFIhEREQFARAwAICKCiFjAU1UAEqoaqaoFfIBJQATEgKeqAAAxYFUVACAGBDCABxgRQUQEEMAXEQ9QwCaACCABKGBVFYAEoAnAACRERAEABURVASwgAICKCAlVRVWtqqKqMSAiIgCAFREP8FRVVFVFBBFRgARgRQQRUQBVtaoKYFQVQFXVACQAkxARKyIAAEZVAUiICAC1AAsACICqoqoKWIBaIgKAiBgRQUQUYJKIiAEMAGAAEoAAClALMACqGgOaUFULABgAQAAABRART1UVIAEoQAIQwAICMAlQQAAFJAEACICqWoAEoKoqAEAMKOABCgigCYAEIACASYiIqKoFSAAW8AASgKeqFiChqjGggAEABAAwAIAHGFVVwACIiAEAjKrGAIABqAV4IuIBBrAACRERwAMsoAAJQAEABUiIiBERHwCwACJiAQNYVbUACUABAQAUsABADPiAAiRUNRYRHyAhIj5gAQAFAAwAIKoaAwYAMAmABOABTAIiwAAxoAmAWoBR1RgAEADAAEwCLBADABYQAMAAAgAYQAFRVQt4QAwAGADAiEgMKEBCVWMAQAESgAWoBXgAIiKAAiRUVQELkAAsACAAgACaAEgAAgAIQAIQAEABEoCoqlFVARQgAQgAoAB7A9QAAAKQAARQQABU1aqqAgA2ISKeqiqgImIAAAUANKGqCniqGouIAAAKCEACUMAACggA4AE6CQDQBGABRMQAAgB4gAAAAngACUAAAA8AUFWNgBiwCVWNREQAEoAC1AIEICEiHiAJQAEBFIgBAAsgIj5AQlUtIEAMaAKIAAOoqlqAhKrGAIBJAFZVLQAgQAzYBCAAgE0AqqqxqlZFRAAPALAiEomIFRFPVS1gAAUsYAASgA8oYAEBFCChqjFgJwEGiAAAVdUqYFQ1BmwCUMCqagxYQBOqagEDRIACMaAAqmpVNQbMJEABAAViVY2BCNAEAKAAgAICaAKQBGCBGLBALCIGUAAR8QABFLCAAAAKkAAUEABAEgCAAQQAsICqqgICICIGAFCASYAkAE0AAEZVPQBAAQBVVQUABCABKICI2ISIKKAAgE0ACgAowN4MYAGdBAhgAAGMiJgEQAIwqmpFRAAB2JuqqogYQAEDABhAABKAAgKQABQA0AQAYAAAAQygAIACJAAFSAAGYBKgCYC9AR5gAFTVAiQAAZgExCIiAICqagwAxIACFpAEAKCAVdUIAFARMQmAhKpaQAAAFREBACwAYAEACyAiBogBAAUEIAFYVbWAAApYEfFV1QIWYJKqGlWNAVQ1ApgECEACsIAmAKOqFogBAAOgqjEAYAEDAAiAiPgJQAH2BVDAAh5gEoAAMaAAgAIAMWABBQAUEEABgBgA8AAFSAAGAIgBAAUABDCqagELGABAgRgwAAlAABKAAAqQABQwgCYAEoAAJIBYVa2IGIBJgAE0AZAADKAACcACAqiICACgAAlAABKqKgAJQAEAA3iAAgIwCRAAAxgAQBKAVVVNADGggFVVEiIiCVUVVQWgloggIgIIwN4ACwAYQEUEAEAAVNUAHmAACwAoYAEBAAQAUFW1QCwiJAAAC5BQVZ0EGMBTVQAFEBFPRABIAArEqiqqCiAJgATgAQYAEBEBiAEDICIeYEXEBwAEQFVjQEVERAQAwAICKGABEoAPAJgEAOABAAIAxAAiIiKiQKSqIiIKWBEBMACqCoCIWBEREVERASABxIACPhABJAABrIiYBGCBGEBEPEBV1ahqCFgRsQAJVY0ACwBYEfEAUVWbEBESgAUEsKoKYEREAAuQADzAiIgHkBARAQwAIACAAh4AIAAJwKhqDAigAKpqAVFVEqqqIkJCRCwggAJMAmIRQUQUUFVVIAYARFUBDICIeACAEREAKyIAJAALoKoAJIBYRFRELADgAQCSEBEAVJVJIiKAERFRVQGMqiqAqsaABURVFRCABKCqigFIAApQS1UFQFWNiFhAAAWsiFhAVNUCAAqQABQAsCIiAEAMKGAAAAuQABQgAViAvQEGEABAAQFIAAqQACygAAnAACQAC5AABABQQAASgKeqnojEAAnAAgACAFjAACQADyChqjFgAAsAqKpaERFAAQMowCRAAAVIqGoMANgEABADVlUtACBADFgAVTWABQAsABADiIgPkAAMAKAACcADRFUjwAAkAAsAmATA3gBJACQAA1gR8QESgK+qESAJAEABAE0AJIAIUBERAMACEWBV1QIAHsDeAAEsAGATAIAVEQ8wgAAABhCAhIjEAAnAADEgAAkR8QABFEBVFfAAAAMIwCRVjQEFLCCAATyABOABAEZVPQDAAwQgAWgCsAmAhIgIQAJQAFVVAMCKiACIiAGYpKoWAJAEgAGoBQiAiChAQkSsqhqABCCq6gEKCEACEABAAACjqgoASAJQQAAPAJAEQC1VVQBAAQPoJADAAgBGRDxAJwEGAFCASYABEBEDKBADkgBIAFZEYlU1gAUUEECBGIgAAWIAVVVAgRhQETGAARQAEABAAB9QQAADAFhVjQAACwBYQAELAChgABURA1hAABKq6gNMAkwCEFVVVY0BAFXVEEBVLWABEoAFBIgBA1gAwAIKWECBGNAEYAEAAygAEAOoaggYwAIhIIAFEJEYABDAApGqxoACBlAAwAIGEMAHSAAWADCAJgADxIAmAAEALOCpqgVigEmAAgaIAYAYAFDAU9UY0EmABQRARDyAhKpGqhoDJAAFmAQIECcAEoAFAGIRiQALaAJgEmABAwgAIAmASaqqAAlAVFUBVNUCACoiJgEAaALAAACSAFBVERFVVQFIqKoBBFAAQEUkBgAUABBAAQAFYkBERAAmAQIoYAEBNAEAKMAkQAESgAUUYBIggFXVGACwgAFigASgCRExgACxqsYAgAfEAIAAAAqQADwAwAIABvBUNQI8ABERQAEPQFVjwAIeQAJQACACAASwAIABqCUiPmABEqpqAQsYAMAAApAQkQgAMKpqARKATQAkAA8QABHxARJADCAiArA3wAIGADAAqmoBgAggAQigAIABIkABRMQACliABBABAAYAUIBJgAEsABABCgAoABADTAIM4AEAApAAYhExgAAGALCAAAoAGMADACygIuIBJFTVAgAKAFiAhIh4AIAmAAEADACggAFIAAIoYAFU1QAGAFDAAAACGEATAICqqgWYJCICkAAEABARMYACAqiqKkAto6oACgCoiCggIkICMICKiIqIUVULmISIAAhAAhBVBRDAAAqQAARgEqCAVVUFBFBARMQCKiIAJAALeAAJQAEAFREVEQEsIACAACRExCZU1aqqiggi4gFxAjAAgAIAHiAigogoAOABmgAiERFAJwECxIAVEVFVEqpqRERFBFVFVQ0AYAEDICJWRHwAQEQEIAIUQERIqGqsqqiqAgrEAIACiIiKiAUABLAJEVERsQBALCIACgAIAOAB1AIMQC0RAQBQETEi4ouIEZEQIAHYhIhYEQEAUCASESMioqoARlUFMAAigogYVbWqiqp6IoKq+qrqqaoREQAAD1ARAVAAIAasqqKqCkSAAgKgqjGggAUQESMiiIgVEQ8QAFVFVT3AAkwSEUTEA5gkIgAACgAIACAiogmAWoAmAABPRBARCwAIYACrqgqgqlZVARQAEBGRBKCAJETEiIgCsYgYQAEASQBGRFRVmSQiYgABACwgAIACTAIUALCAAUgAmgCYBIiqKiAJgARgE4ACAAIYAEAATQAkAAuQADQBCEACUADAAwAMAGABBZikqh4gCcADYsADACQBkAAsYAABAATQBABgAIAYABAgBiQBxACTAAEQEQtYIAQUAFDAACQABSzgAwqQAEwCAFBAABKABygAEAMKRACAAQA8AMAAFqAWEAOoqgLsCxABBlBAAACbAAygAAlAAA8QAMAAABYwImIAagEeAGAAAAsoEAEWAPAABQBkEoCqKiBADAjAJEAAAAEUIAEIYAALAMSABwB4gAUAJAEAKMAkQBIAgAI2AQgAYAAF2BuggEkAAApYABERVVVAEqpqABKATgIA4gQA4AEKoKoKaAKwgAAACgCoARQAMAAJQAAAVVULoKoKGABAAAABDAAggAKIiAFIqKoCJAADCMCTBQjgAZIAAATwAAALAChgAQN4AJNExAICKMAkwAMswCTAAhFgAU2oagyQEBEBADwAIAIkAQD4IqJADAAoYAGdBAgQATYBRIACAAJYwAM0AVgRiYEYUFWNAQvEgAIAFjAJAMACMaBADCgQATYBRIBNAEZVLWAnAaiqAgoACGABBSxAAjAACVWNAAAL6CTAAgoIAGBU1QIKAChAAlAAwAAkABURC8QAQAwoEAE2ASjAJFU1AIACFtAEAKBADCgAYAFNADEAEAMkAAUEABAAQAELAMQAkwAFDMDjAQRQAEATQAwYQAAABUiIiAUAFBAAQAAFPMAAABYQABERgARgAAAFDEDCADYBkAA0AQDIJBERVY0BAFVVC2gCEMACAmgCAIgBEoABbEJVFVDAJgAFBCABWEAAAAUsEAMKACgQAwAGALAAQJwANAEYwIpIDFggAgAUIAEoAKCAJAAFACwAIACqGgMAFlDAAArEgAJMAiIAVfUBAQxAAhCASYAACgDEgAUADKCq6gECGMACAAJYwAACWABVjQEPABAgBiyggAEADACgAIAAJgGIqoaABRSIAZsASAAhYAH2BVBAAAALkABiQAEAAWIAIE4AFiAB2AQAIACAJAALeACqqiJiAAVIiIgFDAAgAAlAEgCAAhbwABKAAAoYAEABgBhgEiCqqoACRkQEADAJIAYUABDAAkwCFCABGIAEYAFVVQUEUABVNQC1AAUEiAESgABMAgQA0ISIeIACJAwAYAASqqoAk0REAAUQEU9EAKyIoKoiIgIogKqqiAigQAwgIgpoAkBESAAKICIeoEAMCEBCVUVVAUgAHqAiAqCAAKhqDChgAFRVEwAJIFZVLwEo4AEGEEBVFVW1AICoqgIGEADAFxEPUABAAAUEUFUFEMAAABZARBARH1DAqqoCVlUBFLAAqgrgAwqgqgAeoABApKoGUIAEYBIACSACFLAiYkUEIAJQVQt4AAlVBbCqqqpKAghFxCYAmxARHwCIAQsYQABNAAawAICqKgCAAjFAAlDAV1VU1QIGQEQQEQuQAERVERFPRBARCyAiRkRQVauqoqqaAASIARERAUREVESsiAB4qgpgAUREAFQVVVXAABZQAMCqKiKiIgKgqmoBAAUEAFAAVVURARBAAUQEVQWwAAlAEwC1AFFVC9gEACCAARARAVREmASQABRARAygAIAFABQAEICEqgqggABWREgAYgADACiAiBiASaoai4gHCGABVNWoqgBMUlUBUFUFBDAJQAEBAEwCAPAAA8SAAAYAMACAAAACAFjAACQABRARDyABGMATEQ9gkojEgAKeqsYJgARgRcQAFgAQVY0BBQBiwAKaACygAIAAJAAFAOIE4AEWQERiwAAeIIABADxAVTUCYkABC8SABRRARCLAAjFgAQViQAALkAAMACAJQAELKCCAEZEQQEQiAMCqqg8AWABAVDUCFBBAE4AFFCABGADAAAqQAAwAIACAAgAWUCAGABQwgAICkAA0AQBYQBMiYgABPFUVgElADHgJQFU1FpEYEMCqqgU0AQDEgAICABgR8QADKCCAAQAEIAHIJABAARKAJlTVAAIASAIwCYBJgJkECABgAVRVAQEMYAESgCQAAAuQACQBGABAARIiogCAAEwC1AACWEAAAAGoBWgCYBIgAAlARcQCBgBQgAQgAIACJAABbAIwgAUEUMCqqohIDAiggEkAAAIYQABUNQYABCABKEACEMAAAvB4AAE0ISIeIACAAAYQAMCoqgUsACCAAgAWMIAAIRAnAANYIAKsqoaAJgBERAAACygAYIAI0AQAYBKABQAsYBKABRQAEMACMSCqGqtqBMSAAqiqAayIKBADAAIYQAEABWwCiAEAAQygk4AQEMAAAALYBKCqGomIBxhAAQOoqipgVTVWVQsoYAEABQyAqsaAqKoCCkQiYgEPUMADFIgBBQQwAIAAHkACsACASQAWiAFV1RiwCVWNAE0ABgCIAQUswCRAARKABVBVAwAoAGATgAAAAjAJ0ARgAAEAFCABWABAAQAFBFAAwAIKWEAAVNWqqgGoBShAwgAKGICEqlqAWoACAAagFqAACUATALUABQBsAgAwAAnAAAoAGIBJgAIAFogBBSxgAAUADKAACVW1gE4CABSwgAIAFlDAAAoAGEBUNQIsEAMAmgBiwAIkAE0AAAKQAEwCABDAAgAGUADAADGgqqqqGgMKWFVVwAIGAPAAAAuQAAwQJ4AIADCATQAAHmBFxAAkAA9ARCwgACKiAAkgBgBiQAELGMACBgCwQATEgAU8QAELRIAATAIUIAEoECcATQAiIgIYQAASgAKIiAcAhIBNAAAxQAIwAJMAmwAAVEQ8QABPRCxAAvAAAAsAKCAJAECAGBDAAEwCBCABCMAkEYkBEoAFSAA6CSABKAAggE0AJAALGABAAQMoACAJwAAeYAEBLCAiYkTEAtQCDAAgRkQsAGABRMSoKoAAJAABFCAhIoiIigiAJAAjIiQABagFCGASAIAFUFUAAEmoqhURACMiVlUVsACAARQQgISIGCAGSIgIIiKqKqoKYAArIiIiCiAiHgBgE6oKIICKiBURAJMAUFULKOCJiEkAFkBELICqRqoqAEAMMAlQEVERQUR8ETGABYyIaEJEPMATESMiAhhAAVRVAQADhABADBhVtYAkgAgQVRVVRVWtiBhVjUQEwAKqqiQAAAEsoACAARRARAQwgAU8VQ1V1SZU1QcEMEAsIpoADGATgCREBCAGVFWNqiqAiIiqWsAAVkQAYkABq6oWsEAsIioiRkQQER9AVQVQwAJMAjShqgZQQFTVAioiFhBVtaoKEANeQkQ8wACaAAAEYBIgACICIIACAKqqIiJGRATwABKASagqAAlARcQC7A0QETEAgAEADCCqqqoqAIAmABKAByggAAnAACQABQAUsIAagAQgAKqqAICqqoqIARQQQAESgAAACgDYBCCAAWwCIAEoYAEABQQwAKpqAU0ATAIMIIABBAAQQAH2BlggVlUDAIiqKuABMQDgqWoMWMAAAthJgADUEhEDAMSqGgEKCKAAqioAgAIxABADCgAIAGBVNQIALBACCsQAgAIACjBJRCxggRggAXiABQA8QAEDICIWADCqakXEAAAGEIAEoAnABwAsEAIqIkZVY0AAH7Ai4gFMAgQIAQEAPMACJIAYUMBTVQUUiABRVQMA+CISAxaIAQUADABgABKABQAsoAAJIAYALBADCgAYQABNAJIAVEQ8gElADCgQAwoYQBMACcACCgAoQAKQBKAAQAxYQACrqhYAMIAAFhDAAwAUADAAgAAKANhJAIAFmAQIYAGdBACoqlogBkgABiABGAADeACAANQSEVFVCwBIAqAWoAkAwAAKWMAkAAABAAygCUAAEiJiAAABDMAkQIAYUMACmgAsAGABAwAI4AGaAKyIiKpGgCSAGNAEACCAAiQAATQB2ASgAAnAAAJYQBIiYgEBADzAAApYQAEDKICI+ACAAVRVY0ASAJOAGPAABQRQgASgQAyQUNUQUMACoqqeiFggAqyqWkBVNQJURGJAAAUAFLCAAiQAAQxggQhQVVUgBlREIiACSAAKxIABYsAAAALEImIABUREIhEJAQUiVTWAAAp4AEAMAFgAwAAACsSqqoAFFDBADEgC0AQQAwqQADQBCGABBQA0AQB4CRERQAAFAGLAAOwNsKoaAwAWkASggIiIARSwgAIGAFDAAjoJIAFIAjAJQAESImIBAAEADGABAQygACJiAAFIAApQywAKAChAQkQEICEiBgBQIAYEsAAJwAAABgAQAMACCgAoAGABSQAKWABAAAAFUFULKEACMIAABgAQgARggBhgkogoACCqGouIB0gCADCAB8QAgAeQABTwgBgQAFWNAQADKEACsIAANgGQACxgAAEsoIAABgAQgISIGADAAgJYgAQQAwAKGADAACQACyAiBiABxCISAwA+ICJiAEREAAsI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EADAAyzAJEABAEmoqgcYQAEmAQIoAOABADFgAAUEAIgBBUgAFiChqgpIAlAAQAAFLKCAAD6AiBgAQAFPVSMAwAJRAmASoIAAPkACsABABBiABCAAkwABAEREDAAggA9EAPsCGEABA1iASYAFPMAHFACwAPsCRICqqgUADKAiYgAPUIAEYAEDCKCABRQwgCYAABURAQQwAIAAAApYgAQQAwIACGAAEoAHMAmwAIAAJAALGMACAliABGABAAEALAAgAKqqgEkAAAIA2ASgAKqqCcACChjAAgAKWEABJgECkAAMIAAGEMACTAI0AQBoAhBAEwAJQAALCGABJgEWADCATgKopaoWMIAAJFTVAgAGUABAAQAFbAIQVbWASQAABhAAQAEAARSIAAAPiBOAAgCaABCROAEYAEABAAEUEEATAIAmAAvEgAEANAEIYAEFLKCABYyqKqBABChgAQ+wgKpqDBggTgAKSAIwAIACFlBVjQAFIkAAVdUYADCABQSwkwAAARQAUABAAAvEALUAASygqhoCClhAgRjQBCCAAjEAYAEDxIAFYgBAAAUE0FqAAOwN0FoACSAGJAEoIIABLEACUIBJIhIBCngiEgEKAFgAwAIxACCqagEDCKAAgAAGsIABBAAQgASgqmoAEoAFmATYBACgAIAB2BsgAAnAACQAAwhgAAsoICLiAQCaADAAgAEUABCABBADAAIoACCAAiQAAyhgAAuoqlrAJAAAAQzAJCAGFACwgAIkRMSoqgUsIACTAEkAACoiBlBAABIiIgCAAQAUsACAAhEA4AHUAjShqh5gAQE0AVhAgBhQgEmABTQBCGAABVDVEFAAEfEACxhAARKAJgABLAAgAIACHmBExANsAiABWMAAVkQEiAEABRARHwBQwAAKGEATAIACJAABDKAACcCoqgUEAFDAABZgEmABD0BVLWCBGPAAAQxgAZMAAKyqWsADLGBExAMUAFCABCBADAB4AIAAJgGQAHQSgKrGgCYAVFUBCyiAqnoAgFVVDwAQAMAHDOABFlARMYAFADQBWCAGBFCAhKraBABgAFRVAAEADACgCUAmARaglogYERFAEgAJwAKaAEgABhDAqqoFAAQgYQAFABQAEFVVAEBUFUAAVFUBBUgAAlBLREgAAAqQACyAqqqqWgBARcQARlUVQEQsYEUEVTWAAgaQBABgAQMoYFVVVFUTAKpqAQCdpKqiqgAkAA+IAQBNiIgCAngiYkVERCQWEQEEUABVZZKqKmAAD0BVfQDAACIiiIgBLGAABQxgAQOgqhYgoaqqqjEQA4iIDyhAQlVJACQAHzCABRRAVVFVVVULAMSATYhIJCIKWEABEoAFmASEIqIAgE2IiAFigARgABUREiKiAAlVtSKCiIiIAMSABQRQVbWqiqp6quqLiBWRGBAgBhQQAMAAAAoACAAQAwoAqIgAkAAMIACAioiKiFFVVFVFRETEABbwREQBT0RURAAEAFAgBFRVVVWNqgKoiAAwSUQEAFAAQAFERETEJERERcSKCKqqAIBVVQWYBKiqKmAAAKOqAEwCLMAkVRVAAQMAWABAAUQEAEABC2AAAQAEQFVjgFqqqgkREUASgAGsqlpAAAsYQAASgKiqBQQwgAUQEQEkoaoKWBERgISqGgDAApoALEACMIAFJAEwCbAiYgAmAZIADADgAQAGUABAAIAYIAFYwAMAFDBADMgkwFPVGIgAAAsoEAMWIAEIEE8CFIgBRMQACjAJ8AAFLCBADFiAWoAFADQBMAkwAIAACgAIAKAJwAIhIKpqgRiwgAcAWIAEYAEPYBIggAEAbEJVQxGJAQUiwAIkAFVVCxgAQAELGABAACYBCgBYQCcBAJIAYkBUVQEABSygCUASgE0ACgDEAAlAAAADWABAAQMwCVAAVTWAAQAEsAAJQAALABhAAZsAFBBVtYAAAAqQAAyggAAKWABVtQC1AAMwCVAAQAEAA1hAAGoBBlADKGABARARD0BVFTAAgIqIAAAKAFhARMQA1AIMYAEAAWwCMAAJQAEAVVUFqKWqAhhAAAtoLQBAAUQkBhSQBABgAAABABQAiAAFbAKIAQuQADwgBhQA0EkAgCciFrCAAhYgAVhAVTUGBCABxIAFABSIAYAYUFW1gAAWIAHEgKqqBWwCiAFNABZQAFWNADtJRCIRsUAExIACAihgAQUALKCqqqpqgRiwAEAIxIAABrAAgAUAFIgBBWLAAiYBWADAAgIoYFXVAoiIAWJAgRjQSUAMkAAswCQgBgA0AVhAEwAiIoAAqqoRAKBADFhAJgEKmISIRAAJIAYEsIACFhBVtYAFFEBELKAAkwAFDKCAARSIAQADAAiAiAgAYABERAASgCYAAUiIiAEEIKGqClgAVbUAgCQAAAEUMIACBmASIAkDABhAAVRVRUQSAICIiFFVBQQgARgAVbWAAgZgEmAAEoAAJAALCEAtVVVAAQOQACwAYAABFBBAAQMAKAAggAIACsSAAgAKkAA8AEABAEkACpAANAEAxIAABrAJQBMAkwADCABgACYBJgEoIIABLACgCUAAkxARDwBQEREAwCQACwAoEKtqKCI+wCRV9QASgCQAAA8AUIBJIuIBiIgPAFjAAAIARACAABaIAQsAGABAAAsgIgEAIACAARARAyggCQDAAxQgAXgACUASgAUAPABAAAAPIAFYVY0BBSyAqsaAAUgAClgAVTUAQAwwCfAAAQwgAIAVEQ8wALUATQACAFjAABYQwAACxIABSAAGUIAEIAnAAkwCDEACUIAEoIABEBEDkAAEIAHYBCCABQQAUICEUVUAAAEQEQUMAGBFRAFEBEABAUgAKiIGEADAAgoA2ASAqlqABCCAAgJYERERQUQ8QABExIqIiohRVQASgFFVBQwAIACAARRgb4ACRkRERCygCcAAJAADkFDVWFUBAAQAUMACApAQEUREJwERoCICIECsqgJoAgCwqqqqGgMKiIggIgooYEXEqqoABhBVVQDAAIgICUAARMQAEQDgAYgIgBERSQAK2ATgAaKqESAAQCwiABYwgAUMIACqSkJVBTCTVDUGLOABAAawQKiqsaoCGIBJgE2ICAkRsSIiAJMAC8QiAmATACISA5oAACygAAnAAwCMiBjAABYwCVVFRERErIgooCLiASRUNQYAVFWtqirAJMCKiCYAVBVAAE0AAhjAAgYgoaoW8FTVAgCqqjEAYAFRVQvweAArIgIYABEREUFVFYhVFREBIAEogKoqgKqSAAAEUFVVAwjA4wEUABAAQAGbAASgFiAACcCIiIiIB1ALUEAAAAE0AQAoIAAJVbUACUAAAAsoIIAFAARAVS0AoAmABGAAJgEGIAFIAkBEDCCAAh5gAYAYsIAAHqAACcAHBABQAEABEoAFDCAACUAAAAUEABARsapqAQABACxAAlDAABaIAWoBFjAAgAIAAqiqxgAJQAEAH2AS4AEAAhgRMYAAJACrqjEAYBOqqqoaARbwRcQACkSABQwAIIBNAAAGYBIQAwYAUADAAwzgAQKQAAwgAAlAAQFIiIgAABYQgAQgAIAAMWBUNQY8gISIGIBJqhoDBgCQBMAkwAAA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AIAAJAADUAtQAECAGLCqagEPsIACAsQJQEQkFhEFADQBAFhAAAMgIh4gAIAATAIU8ACAOAFoAgBQQAAFBFDAAgoAWICEqoqIxACAAgAKAAhAAlAAETGAACQAAZgECAAggAcoACAAgAEEABCABKAAgAEABCABeAC1AGtERAADkAAUEEABAAMIYBKqagEACyhgAAFIAAoAiIigqgAAJgFYgARgREQAAagFWMCIiACICICKCIACJFTVAgAKCGAAERESqiqqGgMKGFVVVQUQgISqWkABq6oCGBExIgJgAAAFPABAAQEsIIACAgAYQABUVQAVEQEUIAEoYAEFIiBWVU9VEREAmwAEQEQQEQMAKICIWMAkRATAJlQ1BgQwgAUEUMACoaoCKGABEkAMCOADAAJYQACAGLCqqqoaqyqAqCqATQCICIACoqqaAACMqgIoAGABVFWBWEQMYAGAWERERBRQwAAxgIggIhbwAFXVGJAEAGAABSygCRFBRIyIoKoAmlBVVFVVVQAALwEoIKpqVVUBAQAUAFBAAA+wIoKICGAARMQDAARARFRErIgAKEACUFVVAMAAoqoKAAigCSAGSIgIAJNU1QJMEhEBDACgAIACABZQgARgAWMAEoAFAATQBEACEIBagEmoqgUUsIABBKAWYIAYAJAEwBMBBLCAAjHA3gAFDCCAAhYAsAlAJgEGsIAnIh4A4AFGRDxAEgCAAjEAEAMCMAmwgAAACgBYAMACJAAFBDAACRHxAQUMIAAJwAIACtgEoIAAJAAFSAAWIAEYQAEDAFhVjQAAC3gACUABAAOQADxAVTUCABQwgAWYBJgEgKoaAMACJAADWCASEQ8gAVgRMYAAFjCAAgACWEASAAlVtYAAFvAAAAUMEAMqIgZgEmABBQQAEIAEoAC1AAsIABADAB6gAIAAmgAADCCAAjFAArCAAEwCdBLAvoiIAAJYVY1FxAAKWEAAAANYQBMAgAUQEQMIwCRAAQAFAAQgARiABGAADKAAgAGYBBhAAQuQACwgqmoBAAsACACgkwABFACwgAdYgASggAUMoACTAAsoYCYBAngAgAAAAsSqGgMACgAYQABNACQAA6iqxkAMaAKwtQAAARTwAE0AFogBD1CABKCTACMiCkgCUMACklDVEACwgAKSEJEYsEAMKACggFXVGFAAwAI6CYgTgAAKGEATgAUUCAE7CUBVQ0ABC6iqKgCgCSAGACyAqlogBiygIhKKiAUEUMACCniAUdUQALCAAUgABrAACcAAHmABEkAMAChgAQUAFIgBEqoaAwAW0AQggAJWVSMAIAZ4sgAFACxALUABAEkAAAaIAQAFqAVIAjAAgACoqgKaAAQgARiABCAJQAEmAQoAWIAEoIAAAAYAEIAEoACTADWAAAAWALAAgAImAVgAQABExADsDVAAQAALCGABEoABJAEAGMACABYAsACAAAoA2AQQAwAxIIACHgAgAAnAApoADKAAewMsoIBMAixgABJAnAAAFDCAAgZQwAICWAAgBiwAYAFV1VhVLaCAp6oxoIAHqKoKwCTAAwwAYBKAAAAKRIBNAKiqBQAUsAAi4gPUAnzAAIiIDwAIQAIQgARgAAUEYG+AAQAsQAKIAGoBClhVVcACAEZVFQCwCQBAAQOIiHgAgE0ACgAoIAkR8QAABQAEsIACAihAArAJQAAASQBWVT2ABBADJgEAWIAEYAEBFBCAvQECABgAQAEAC5AAVFUVsACTVFUBSQAAAgAIYAAAkwBIAAJYAEAAEoACABYQAEAAahkAwAIGADCqCgCgCcAAACIiqCqTRASABCAAgCYARMQAJAAFmAQoAKAACUAAAyggqmoBAwB4gAICWEBEJBYRAyggqmpVVQEfEMCKiAAWQESsiAB4AICqqgUEQEQ8VUVVVVUBAAygCcACABYQVRUAwANIAL6IICIqIiQAUVUAFREDaEJVRUQsgIgoYABNAIgIQJwASAAmAQiAiPiABUREFGCSqpJQVQUADGCBSFUtoAAiQgJgEqAACRFBRERESAAkAANYQAADKICI+CJiAU2ICIABSIgICUAARARAAQBNiAiAAiQAD5CEqtqEqoqqAlgAQAESIiKABQCsiAhgAUTEJgADxKpqgAgQQEVERcQAkgAADMAkVZWEqgIIABADAsQAgAAKCEAtwAAkREQABQBiAEATAAlVVcAmABKAAgawAIACFiABGABAAAMACICqYgAAA1gAVVUREYAEIAC1RMSKSAwIYAAFDKAAgCQAJgEWUABAAQAFABTwAAAFLCAACUABA8QAgAIGUABAAQFMAhAgBgQgAQiggAEAYsAAHiCAJgBExAKSABRgEmAACwigALUAA1iAWiJiAQViVY0BAE0AAAYgARhAAFQ1AhQAiAFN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wAAKCEAtQABqqaoCAAoYgISIKACggAAkRERExAMkAQAYwAIABkBVLcAkQAAPUEAABQAE0EmATQAkAFVVCwhggRjQBAAQAyQATYiIAjYBqIh4AIAFYkABD1BVjQEFABQAEEABEkAEAFgR8QBNACFgRSQGLKCTAAFIAAaIAQsIoEAEaEJEBBDAqqoFFLBADKiqWgBVDQEBrKqGgAVQ1RBQQEQkFhELaAKIJ6lqDAigqmqAEIgBCygQAwACaAIgASgggFXVUFVjAEABq6oxEAECICIRYAAFPCAGIsAAChggBhSwgAIGsAAJIAJURGJV9QADAFgAwAICxIAHSAIAUABAJwEAAijAJMADJAEoYABqARZQQAAPsACATQAAFqAWoIAAJABNAKiqBQRgEqAAgIqIAdgbYAASBhAAwAAACgAoAGABAQAEYBIgIiIAgAAxAKAAgCQAREQBCwBoAgAQQAEDkBARA5AAREQsoEAMoKoWEAAgBgRQgAQggAIAAgBYQAGAGPCAGBDAAEwCFBAAwADUAhSIAQOQADxAAAALAFgAwAcUQFVjQAAADxCABKAA+wJ4AAlAEgCAVVUFFACwCcAAAFZEDABggQhARAxAQkQMAGABEqpqAACjqnECsEAEkAA8wAAAApAAQsAAMUACUADAAkwCLGAAAAOIiFjAAAoAxIABPABAAAWoBcSAACQADxBVNSISAwIAGABAAAU8IAYAFBCAWoAABrAAgABMAiyggAAxAKAAgAAAAigA4AHUEhEfABCAxwMIgIgYQAFU1QAAIiJGVRVARBQgASgAYAESBgDwABKqagGZBBhAAZtQVUSESaqqqoqqKiAACUBFRFUVQBIigqrGALUAVVUSImIBKyIGsIAmAE9EDEACUABV9VRVAUmoqgEABGAS4CVU1agqAIBJABYAEABARERFBBGxQAwoIKoK4AEAFhAAIAIUEABAAAUAYsACAAJYAMACCiAiIiJMAgAUANAEQAJQwACSEBEDkABMAkBVjYgYwIqIigiTAAsAaEJEEBELkBARVNUCiIgREURERcQXEUTEAgpEAIACBgBQVY1UVQALGABVVUBEREVERARVNapqASMiAJGqoqoGAFDAAAoAKICqqqoCAAhAQlVVVQEQESsimgAMEAOaAFBVCygA4KlqDAhAAlBVBbAAgAUMIIACJIAYABBAAQ8QVRUAwAIACgAoYAEAAyiAqsYACRFRwAIGsAAJQAAFAFREBPBEBEAABRARAAuIiAAACEAtA1ggBhRARAygAICqqgUEMAkRMQCAJgASIiKAAAACGEBERAAFSIiIB1BLVQUAEADAAAoAKOABMSAAImIAEoAVEQOQACwAoIAAJAAFbEJEPADAqmoMaAIAEABAAAADkAA0AViABGBU1QIeIKoaAQAxAKCAJABNqKoCFvAAAQAs4AEAHgBgAQFIADFgAQCbAEgAApAQEQsAxACAASwggAEADACggAAkAAMAWBExgAEUMAmABGAACxhAARKAAUREBFAAQAEPUABAgAgAsIAREQsIQEJEYoAEoIABSAAG4PEAKiIWIAEIEAMCACggIuIBJFQ1BkgAFgBQAFX1AAUMAKAAgAIkAAEUAFBVVcAAJAABAAQAMACABQTQBEAtwAICKACgAIAAAAoAWEABEoBJAAoACKAAtQxgEoAAqKoCAiggAIAAAAqgqhaglqoqoACTAFVVCzBJVVVVLUACUBFRAEABA8QAgAFIAB6gAIACAAoYVVUAQAFUVQFNAACaAAQwqmqBGACQBKAACcACmgBiQAALAIiqKmAAgBjQSYCoqgIKACgQAwIoEAEKGCAGFLAAgAIWiAELoKoRYAEAAWJAAQAFrKqGgE2IiKqqAQAEUMACTAJ0EmATgAJGVUNVtQlAgQhQAMACEWCBECABxICqagQoYFTVAgAKRKoaAgIAmASgAAlAgRgwAIBNAAIoEKtqDKiqhoAATAJsAtCEqhpAARKAACQAAVRVFRBARcQAAihgAAAPEEABAZgECEACEEBriYgAFgAwgAUAFABQQAAmAQIAWEAABQzAJEAAagEKGEASAIACFjCAAtQCBMAACgBYAEABAAFURAxgAQBRVQuwNxERgASgAIAFJAEYAEBFxAAKkABURCwAEAMGUABAAJsAmARIArAACSAGABQQAEBExAMALACgAIABLACggAA6CQAQwAICxIAAADFgAUmoagTYhIgIYAASgAdYAEAAVdUYEFVVwABxAhDAAAogIgIARACAARSwAAkR8QELCBCKiIpIDABYQBMAkwCbABQwAEAsIp6ICKCqagEABSKABCCADxiASYACFgAQQAEDkAAswCRAARGRGAAwAJMATQAkAE2IiAEUMIACMWASgAUQEQsAKBADAsSAAjGgk4BYVWNAAZsANAFYgARggRhQwALsDTCqqgD7AigAoEAMGEABAEkAAAoIoAB7AxQgAShAAhAAQAADKCAAgAJMAuz/AcQpTgIaYeJkAAAAAElFTkSuQmCC";
	//#endregion
	//#region packages/touch-effect/src/unity-runtime/assets/FX_TEX_Trail_03.png
	var FX_TEX_Trail_03_default = "data:image/png;base64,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SIgICd/3SafT+L6PiACQEBEeD4CI8FQATBIREgCPR0R4PIggIjweABEBQEQAEBEAJokIAC57ugzA/0ciwr8CICIkECEB8N9AREgYYxARjDGICAmAhIiQAEh4nkcmkyEIAkQEABFhXwBEhATAUyEiTAJIiAhPBYCIIEACYF9EBAARAUBEABARAEQEABEBwGVPhwH4XyMiACREBIBJIgLAkyEiACQESIgITxWAiDAJ4NkgIuxNAREBYJKIACAipFIpEsYYRASAfRERABIiwtMFICIkAJ4sEQEAERIiwr4APB5jDAAiAoCIAOCyp8oAuOzZICIATBIRnioAEWFvxhgSIsIkABEBYJKIkAhSKdLpNMYYRIQnA0BEqAWQEBEAJgkAMElEAEiICE8VgIhQCyAhIgCICAAiAoCIAOCyZ4sB+F8nIgD8LxMRAGqJCJOMMYgIAJNEhATAJM8YUuk0vu8jIgDUEhESAJNEBIBaIkICQESYhAgiwr4AiAiTAPYmIiQAEiICQC0RIQEgIgCICAAiAoCIACAiAIgIAAIAuOypMAD/34gIACLCswHg8YgIAP9OxhhEhEmIICIAJESEBAAipFIpfN8HQESoBZAQEWoBJESEvQFMEiABsDcRAWCSiLA3gISIUAtARKgFICIkAEQEABEBQEQAEBEARAQAlz1VBuB/kYgA8EypKgBPRER4PAAiQgJARNgbwNMlItQyIggAsC/GGNLpNAljDAC1BACYJCIAiAgJBQBqiQiTECEhItQCEBEmIUIC4MkQEQAUSACICAAJEQFgkogAYEQQwIggACIAuOypMAD/H4gIAPuTiACwNxHhiQAkRIQnYoxBREgAiAgJgISIAOB7HqlUCs/zEBFqIYKIMAlARKiFCCJCAhEA/hURAWBvIsITESAhIuwNEUSEBEBCRABw2bPJALhMRADYn0SEBMC+iAjGGESEBMDjERGM5xEEAcYYAGoJkABIiAgAj0cAEWFfACaJCAkAEWESwBNBhATA3gQAmCQiAIgIACICgIgAICIIAOCyp8IA/H8kIgCICPsCUEtEABARagHsTyLC4wFIiAgJgITneaRSKTzfR0SohQgAtUSEvQEkECEBkBARABIiwiSAhIgAIACAiLA3gEkiggAJEWESQC0RAWCSiAAgIgCICAAiggAALnuyDMD/KhEB4OkQEWoBiAgAtUSESQB7ExESiFALICFALUQAmKRAAuBfEREmAYgIAJNEBABVxQ8CAt9HRACohQiTRASASQIkRISEAAmAhAIAiCAiTEKESQAJAUQEASYBiAiTABAhASBAQkSoBZAQEQAmKbA3RABw2ZNlAP6/EBEA/l1EhL0B7AsiAOyLiIAICREhgQgAexMR9gYgIgDsi4jg+z5BECAiAEwSEQBEhASAiJAAEBEA9iYiJABEBAEAJgkAkECEBMDeRIRaiJAASIgIAJNEBICEiAAgIgCICAAiAoCIAOCyp8oAuOzZIgBALREBERIiQkIAAAESAE+GiFALICEiJAASIkLC8zyCIMAYg4gwCUBEAHgyRASASSICIogICQEAEEFEmCSAiAAgIkwCqCVAAhESAC77TzMA/1+JCAAiQi2AZ5sCAE+XACLC3gASIkItgCfieR5BEGCMASAhIgAkBAAQERIAIgKAiDAJQESYBJBQQFUBmCSAqgIgIkxCBBGhFkACERICJABEhEkAIkICQEQAEBEARAQAEQFARABw2VNhAP6XiQgA/4qqMgmglgKIkAAQESYBPBkC7A1gkgIJgFoCJAASCgDUEhEeD0BCRACYJCJ4vo/neQAkVBWABCKICKpKAiAhIkwCEBEAJhkRBEiICIggIggAYEQQACChqiSsKglVRQFESKAKACIkRIRJAE+HiADgsifLAPwvU1UA/hUR4fEYEQASIoKqMglAREgAJEQEABGhFsDeRASAZ4uIkABIiAgACREhASAi+L5PQkSohQgACRFhEoCqMglgX0SExwNQS0TYmwAJABFBgASAqjIJQEQASIgIACICgIgAICIAiAgALnuqDMD/MhEBYJKIAPBMiAi1ABIiQgIgoarUAhAREgCTRIS9ATxVIkICQEQAeDwigu/7eJ6HiAAgItQCqCUi7A1ARJgEMElVqQUwSUR4PACIICIAJBABQESoBSAiJACeLBEBwGVPhgH4/0RVAfh3ExH2BSAhIiQAEqpKLYC9iQgJRBARACaJCHsD2BcRAcDzPBIiAkBCVUEVABFhEkBCRJgEICIATBIRABIiQi0AESGhqjwegFqIACAi1AL4V0QEABEBQEQAcNlTYQD+PxERAJ4sBQAESAD8O4gI+wIwSVUBSKgqiACwNxEBQEQAEBESAJNEBM/z8IMAYwwiAoCIkBAAVVSVBEBCVZkEsC8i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";
	//#endregion
	//#region packages/touch-effect/src/unity-runtime/assets/FX_TEX_Triangle_02_1.png
	var FX_TEX_Triangle_02_1_default = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAACACAYAAADktbcKAAAABWZkRUNSJJPjAOWrYpkAABcWSURBVHgB5cRjtCVn2oDh+3mravPY57RtxLYzM0kGydi2bdu2EYxi22bbPH2szap6n2/Vj7PWXr06mWimZ773x3UB4DKXucxltQyAy1zmMpfVMgAuc5nLXFbLALjMZS5zWS0D4DKXucxltQyAy1zmsknf/e53vwvgKgPgMpe5LHHeeeed9453vOMdr3/9618P4CID4DKXuSzxne985zsAn/3sZz8L4CID4DKXuexb3/rWt7q7u7uNMWbKlClTvvWtb30LwDUGwGUuc9WyZcuWvfe9730vwKT3vve97503b948AJcYAJe5zFUf//jHPw6wt29961vfAnCJAXCZy1x05plnnvniF7/4xQB7e+5zn/vcBIArDIDLXOaiz372s58FeDzf+ta3vgXgCgPgMpe55rWvfe1rDz744IMBHs+8efPmvfe9730vgAsMgMtc5pKWlpaWb3zjG98AeCJRFEUf//jHP97W1tYG8P+dAXCZy1zyhS984QstLS0tAE/E932/tbW19ctf/vKXAf6/MwAuc5krli5duvStb33rWwGerBe96EUvWrp06VKA/88MwKTrr7/++jiO44Sqqsv+P7vhhhtuAHDF97///e8DPBV1dXV13//+978P8P+ZAZj02c9+9rMALnPBZz/72c8CuOCcc8455+CDDz4Y4Knwfd8/+OCDDz7nnHPOAfj/ygBMuummm2763Oc+9zkAl/1/9tnPfvazN954440ALvj85z//+bq6ujqAp6qurq7u85///OcB/r8yALW+//3vf39oaGgIwGX/Hw0MDAz84Ac/+AGAC97whje8YenSpUsBnq6lS5cufe973/tegP+PDECtQqFQeOc73/lOAJf9f/TOd77znRMTExMA/9+tXLly5c9//vOfAzxT3/rWt77V0tLSAvD/jQGoValUKn/5y1/+cvfdd98N4LL/Tx588MEH//KXv/ylXC6XAf6/e/vb3/52gGfLt771rW8B/H9jAPblrW9961uttQC47P+L1772ta8FcMHKlStXvuENb3gDwLPl1a9+9asPP/zwwwH+PzEA+3L//fff/6c//ekPAC77X1cul8t/+ctf/vLggw8+COCCX//6178GeLb95Cc/+QnA/ycG4PF86Utf+lK5XCaKIgBc9r9qYmJi4p3vfOc7AVzwhje84Q0rV65cCfBsW7FixYo3vOENbwD4/8IAPJ7Vq1ev/tjHPvY+3/cBcNn/qu985zvfGRgYGABwwec///nPh2EYAvw7fPnLX/4ywP8XBuCJfPvb3/72+vXr1wO47H/RmjVr1nzxi1/8IoALvv/973+/q6urKwiCAODfoa6uru773//+9wH+PzAA/8r73ve+9wG47H/Rxz72sY8BuGDp0qVLX/GKV7wC4N8pk8lkXvGKV7xi6dKlSwH+1xmAf+XSSy+9NAHgsv8ll1122WX//Oc//wnggu9///vfr6urqwP4d6urq6v7/ve//32A/3UG4Ml43/ve9z4Al/2vGBgYGPjQhz70IQAXnHPOOeccfPDBB/u+7wP8u/m+7x988MEHn3POOecA/C8zAE/G+vXr13/729/+NoDL/hf885///OeaNWvWALjg85///Ofr6urqAP5T6urq6j7/+c9/HuB/mQF4Mnzf97/4xS9+cWBgYADAZf/NBgYGBj7ykY98xFprEwD/n733ve9979KlS5cC/KctXbp06Xve8573ZDKZDMD/IgPwZERRFA0ODg5+9KMf/SiAy/6bffSjH/3oxMTEBMD/dy0tLS3f+ta3vgWwv3z5y1/+MsD/KgPwVFx00UUXPfroo48CuOy/0aOPPvroRRdddFG5XC4D/H/3rW9961sA+1Mmk8n88Ic//CHA/yID8FRMTExMvPOd73wngMv+G73zne9858TExATA/3eHH3744a9+9atfDbC/vexlL3vZYYcddhjA/xoD8FREURTde++99/7jH//4B4DL/pv84x//+Me99957bxRFEcD/dz/5yU9+AvDfIJPJZL70pS99CeB/jQF4qiYmJiY++clPfhLAZf8NrLW2XC6XP/nJT35yYmJiAuD/u5e97GUvW7FixQqA/xYnnnjiia985StfCfC/xAA8HY8++uij3/72t78N4LL9zRhj/vCHP/zh0UcffRTg/7u6urq6D37wgx8E+G+iqvrVr371qwD/SwzA0/W+973vfUNDQ0MALtufHnzwwQff+MY3vhHABZ/85Cc/uXLlypUA/20aGxsbP/vZz34W4H+FAXgm3ve+970PwGX70w9/+MMfArhg3rx58z70oQ99COC/UTabzX7yk5/85IIFCxYA/C8wAM/Eb3/729/eeeeddwK4bH948MEHH/zFL37xCwAXfPrTn/40wH+7z372s58F+F9gAJ6pt7zlLW8BcNn+8NrXvva1AC449thjj335y1/+coD/duedd955Z5111lkA/+0MwDP10EMPPfSrX/3qVwAu+0/6xS9+8YsHH3zwQQAXfP3rX/86wP+Kz372s58F+G9nAJ4NH/7whz8M4LL/pA9/+MMfzmazWYD/797xjne849BDDz0U4L+ViEitlStXrnz729/+doD/Zgbg2TAxMTHxzne+850ALvtPePe73/3uoaGhoVKpVAL4/2zq1KlTP/zhD38Y4H/NRz7ykY8A/DczAM+Gcrlc/sMf/vCHRx999FEAl/073X777bf//Oc//7nneR7A/3cf//jHPz516tSpAP9rpk6dOvUb3/jGNwD+WxmAZ8vExMTEO9/5zncCuOzf6Stf+cpXSqVSKY7jGOD/s0WLFi0655xzzgH4X/X+97///YsWLVoE8N/IADxboiiK7r333nv/8Y9//APAZf8OV1111VWXXHLJJQAu+MEPfvCDrq6uLoD/Zb/4xS9+AfDfyAA8myYmJiY++clPfhLAZf8O73nPe94D4IIXvOAFLzjxxBNPBPhfd+SRRx75ghe84AUA/20MwLPt0UcfffTHP/7xjycmJiYAXPZs+cUvfvGLNWvWrAFwwWc+85nPAPx/8alPfepTAP9tDMCzyRhj0ul0+kMf+tCHAFz2bHrjG9/4RgAXvP/973//smXLlgH8f7FixYoV733ve98L8N/EADybrLW2UqlUJiYmJt7+9re/HcBlz4Y3vvGNbwRwxTe+8Y1vAPx/861vfetbLS0tLQD/LQzAv8vvfve73z344IMPArjsmXjwwQcf/MUvfvELABf88Y9//CPA/1ff+ta3vgXw38IA/Dt98IMf/CCAy56J1772ta8FcMGRRx555Mte9rKXAfx/9epXv/rVhx9++OEA/w0MwL/Ttddee+35559/PoDLno5f/OIXv3jwwQcfBHDBT37yk58A/H/3k5/85CciIgD7mwH4d3vf+973PgCXPVXFYrH4+c9//vMALnjNa17zmmXLli0D+P9uxYoVK1772te+FmB/MwD/biMjIyOf+cxnPgPgsqfiK1/5yle2bdu2DeD/s0wmk2lvb2//7Gc/+1kAV3z3u9/9bmNjYyPA/mQA/t2KxWLxs5/97GfXrVu3DsBlT0Zvb2/v5z//+c8D/H9XLpfL7373u989ffr06QCuqKurq/vgBz/4wWw2mwXYXwzAf8qnP/3pTwO47F9RVd74xje+EcAFM2fOnPnxj3/84wCuedWrXvWqadOmTQPYXwzAf8pf/vKXv1xyySWXALjsiVx//fXXXXrppZcCuOB73/ve9wBcNG3atGnf+973vgewvxiA/6TPfOYznwFw2b6oKtZaPvvZz34W4P+7pqamppNPPvnk5z3vec8DcNVpp5122kknnXQSwP5gAP6T7r///vt/9KMf/QjAZXsTEX70ox/94JZbbrkF4P+7kZGRkW9+85vfBHCZtZbvfe9730ulUqkEwH+SAfhP+/KXv/xlAJftbceOHTu++tWvfhXABW95y1veMm/evHkALjPGsHjx4sWvfvWrXw3wn2YA/tN27Nix4wMf+MAHAFxW64tf/OIXd+zYsQPg/7uFCxcu/PKXv/zlbDabBXCZqhKGId/97nd/BvCfZgD2h29+85vfXL169WoAlyXuvPPOO//xj3/8A8AFr371q1+dzWazAC5LiAhBEJDNZvnJT37yE4D/JAOwv7zhDW94A4DLJiYmJr773e9+t7e3txfg/7u5c+fO/chHPvKRdDqdBnDZ3l772te+duXKlSsB/lMMwP5y++233/63v/3tbwCuuvXWW2/9y1/+8hcAF/z85z//OYDLnsi3v/3tbwP8pxiA/elzn/vc5wBc9a53vetd6XQ6DfD/3emnn3768ccffzyAy57I8ccff/wb3vCGNwD8JxiA/emhhx566Nvf/va3AVzzxS9+8Yvr169fX6lUKgD/333/+9//PoDLnoxPf/rTnwb4TzAA+9v73ve+9w0NDQ0BuGL9+vXrP/nJT34SwAVf/vKXvzx37ty5AC57MqZOnTr185///OcB/t0MwH+D973vfe8DcMWXvvSlLwG44PDDDz/8Na95zWsAXPZUvOY1r3nN0UcffTTAv5MB+G/w29/+9rd33nnnnQD/361fv379b3/7298C/H9XV1dX9+53v/vdXV1dXQAueyqmTp069f3vf//7M5lMBuDfxQD8t3jLW97yFlVVgP/PXvWqV70KwAVHH3300S95yUteAuCyp+Occ845Z+HChQsB/l0MwH+Lhx566KFf//rXvwb4/+pXv/rVr+688847VVUTAP+fffnLX/4ygMueiZ/+9Kc/Bfh3MQD/Td73vve9b3x8fBzg/6PPfOYznwFwwRve8IY3rFy5ciWAy56JQw899NA3vvGNbwT4dzAA/01GR0dHv/rVr361VCqVAP4/+exnP/vZ7du3bwdwwc9//vOfA7js2fDpT3/6Z+3t7e0AzzYD8N/md7/73e+2b9++HeD/i/vuu+++r33ta18DcMHPf/7znwO47NkyZcoUPvzhD38Y4NlmAP7bbN++ffu73vWudwH8f/HZz372s77v+wD/382ZM2fOG97whjcAuOzZ9Pa3v/3tixYtWgTwbDIA/42uuuqqq6677rrrAP7XXX311Vdfcskll4yNjY0B/H/3wx/+8IcALvt3+MlPfvITgGeTAfhv9aEPfehD5XK5nAD4X/XhD3/4wwAuOPzwww8/7bTTTgNw2bMtk8lkjj322GOPP/744wGeLQbgv9X9999//y9/+ctfAvyv+sUvfvGLBx988EEAF/zxj3+8A8Bl/04///nPfw7wbDEA/83e8Y53vAPgf9Ub3/jGNwK44H3ve9/7Zs+eDYDL/p3mzp079yMf+chHAJ4NBuC/3Tve8Y53APyveeMb3/hGAFd87nOf+yaAy/4TXv3qV7965cqVKwGeKQPw3+6Xv/zlLx988MEHAf5XPPjggw/+4he/+AWACy644IIL8vk8AC77T1i4cOHCN7/5zW+uq6urA3gmDMD/gve+973vBfhf8drXvva1AC44/PDDDz/33HPPBXDZf9Jb3vKWtxx88MEHAzwTBuB/wY033njjL37xi18A/Dew1tp9KRQKhT/+8Y9/fPDBBx8EcMG3vvWtbwG47D+tWCwWv/rVr34V4JkwAP8rPvvZz34W4L/dxz/+8Y8DuOBlL3vZy4444ogjAFz2n5bL5XKHHnrooc973vOeB/B0GYD/FTt27Njx2c9+9rMA/61++tOf/nTr1q1bAf6/y+fz+a985StfAXDZ/vSLX/ziFzNmzJgB8HQYgP8lv/nNb35z66233grw32b37t27P/KRj3wEwAVf+cpXvjJt2rRpAC7bn5qbm5vf9KY3vQng6TAA/0u2bNmy5Zvf/OY3y+VyGeC/ycc//vGPq6oC/H83c+bMme94xzveAeCy/S0IguBjH/vYxxobGxsBnioD8L/mH//4xz/WrFmzBuC/xY033njjb3/7299GURQB/H/39a9//esALvtv8stf/vKXAE+VAfhf9Ja3vOUtAPuLMcbU+uQnP/lJABesXLly5Yte9KIXAbjsv8kLX/jCFy5dunQpwFNhAP4X3XXXXXf94he/+AXA/vbLX/7yl7fffvvtAC749a9//WsAl/03uuiiiy4CeCoMwP+qj3/84x/v7+/vB9if3vCGN7wBwAVveMMb3rBy5cqVAC77b7RgwYIF73//+98P8GQZgP9VfX19fd/97ne/C7C/fOADH/gAgCt+/vOf/xzAZf/NPvvZz34W4MkyAP/LvvnNb35z9erVqwH+0+6///77v/nNb34TwAU///nPfw7gsv92+Xw+/61vfetbAE+GAfhf9453vOMdAP9p73znO98J4IKVK1eufMMb3vAGAJf9L3jve9/73iVLlizJZDIZgCdiAP6Xlcvl8vXXX3/9RRdddBHAf8rll19++e233347gAu+9a1vfQvAZf9L/vjHP/6xXC6XAZ6IAfj/4IMf/OAHAf4TJiYmJt75zne+E8AFL3nJS15ywgknnADgsv8lK1asWPGiF73oRQBPxAD8f7Bly5YtP/jBD34A8O8URVH0zW9+85ubNm3aBPD/XVdXV9e73/3udwO47H/RJz7xiU8APBED8P/FF77whS8A/DtNTExM/OpXv/oVgAte85rXvObwww8/HMBl/4tWrFix4r3vfe97AR6PAfj/Ys+ePXte+cpXvrJQKADw7/D+97///du2bdsG8P/d1KlTp375y1/+MoDL/pd961vf+tbUqVOnAuyLAfj/5A9/+MMfHnnkEQCebY888sgjv/rVr34F4IIPf/jDHwZw2f8HX/jCF74AsC8G4P+b97///UcBPNte97rXvQ7ABQceeOCB73jHO94B4LL/D1796le/+sADDzwQYG8G4P+b22+//fY//OEPfwB4tvzud7/73apVq1YBuOD73//+9wFc9v/JL37xi18A7M0A/H/0gQ984APDw8MAPFMbNmzY8OEPf/jDxWKxCPD/3etf//rXH3nkkUcCuOz/kwMOOOCA17/+9a8HqGUA/j8aHR0d/fnPf/41gGfq/PPPP398fHwcwAW/+MUvfgHgsv+PPv/5z3++ubm5GWCSAfj/qFwulz/zmc98Zv369ZRKJQCejs2bN2/+/ve///1CoVAA+P/uG9/4xjcAXPb/VXd3d/fHP/7xjwNMMgD/X6mqfuc733l7EAQAPB3vf//7379nz549AP+fpdPp9Lx58+a9//3vfz+Ay/4/e/vb3/72WbNmzQJIGID/r8rlcvnXv/71r++4445bAJ6qK6+88sq///3vfwf4/65SqVS+/e1vfxvAZf/fZTKZzNe+9rWvASQMwP9nuVwu99rXvva1AE/VO9/5zncCuOK5z33uc0VEXOaCc88991yAhAH4/2xwcHBw48aNG7/2ta99DeDJ+sY3vvGNDRs2bABwmctcYAD+v0ulUqmvf/3rXwd4MtasWbPmt7/97W8BXOYyVxiA/++q1Wp1YGBg4N3vfve7AZ5IuVwu//a3v/3to48++iiAy1zmCgPgiu9973vfe+yxxx4rl8tlgH3ZsWPHjq985StfAXCZy1xiAFzygQ984AOZTCYDsC9veMMb3tDY2NgI4DKXucQAuOTWW2+99S9/+ctfAPZ2ySWXXHLTTTfdNDo6OgrgMpe5xAC4ZGJiYuK73/3ud3t7e3sBar397W9/O4DLXOYiA+CaO++8887f/OY3vwGY9MUvfvGL27dv3w7gMpe5yAC46KMf/ehHd+zYsQNgx44dO77zne98J51OpwFc5jIXGQBXffWrX/0qwFe/+tWvDgwMDFQqlQqAy1zmIgPgqh/84Ac/+M53vvOdH/zgBz8AcJnLXGYAXPbe9773vQAuc5nLEgbAZS5zmctqGQCXucxlLqtlAFzmMpe5rJYBcJnLXOayWv8HEGGLd6ro0G8AAAAASUVORK5CYII=";
	//#endregion
	//#region packages/touch-effect/src/unity-runtime/frame-scheduler.ts
	var createFrameSchedule = () => ({ lastRenderedAt: null });
	var resetFrameSchedule = (schedule) => {
		schedule.lastRenderedAt = null;
	};
	var shouldRenderFrame = (schedule, maxFps, timestamp) => {
		if (maxFps === "display" || schedule.lastRenderedAt === null) {
			schedule.lastRenderedAt = timestamp;
			return true;
		}
		const interval = 1e3 / maxFps;
		const elapsed = timestamp - schedule.lastRenderedAt;
		if (elapsed + .01 < interval) return false;
		schedule.lastRenderedAt = timestamp - elapsed % interval;
		return true;
	};
	var createDemandRenderLoop = ({ draw, getMaxFps, requestFrame = requestAnimationFrame, cancelFrame = cancelAnimationFrame }) => {
		const schedule = createFrameSchedule();
		let frame = 0;
		let running = false;
		let suspended = false;
		let disposed = false;
		const tick = (timestamp) => {
			frame = 0;
			if (disposed || suspended) {
				running = false;
				return;
			}
			if (!shouldRenderFrame(schedule, getMaxFps(), timestamp)) {
				frame = requestFrame(tick);
				return;
			}
			if (draw(timestamp)) frame = requestFrame(tick);
			else running = false;
		};
		const wake = () => {
			if (disposed || suspended || running) return;
			running = true;
			resetFrameSchedule(schedule);
			frame = requestFrame(tick);
		};
		const suspend = () => {
			suspended = true;
			if (frame) cancelFrame(frame);
			frame = 0;
			running = false;
		};
		const resume = () => {
			if (disposed) return;
			suspended = false;
			wake();
		};
		const dispose = () => {
			disposed = true;
			suspend();
		};
		return {
			wake,
			suspend,
			resume,
			dispose,
			isRunning: () => running
		};
	};
	//#endregion
	//#region packages/touch-effect/src/unity-runtime/gpu-lifecycle.ts
	var destroyTexture = (gl, texture) => {
		if (texture?.texture) gl.deleteTexture(texture.texture);
	};
	var destroyRenderTarget = (gl, target) => {
		if (!target) return;
		target.textures.forEach((texture) => destroyTexture(gl, texture));
		destroyTexture(gl, target.depthTexture);
		if (target.depthBuffer) gl.deleteRenderbuffer(target.depthBuffer);
		if (target.stencilBuffer) gl.deleteRenderbuffer(target.stencilBuffer);
		if (target.depthStencilBuffer) gl.deleteRenderbuffer(target.depthStencilBuffer);
		if (target.buffer) gl.deleteFramebuffer(target.buffer);
	};
	//#endregion
	//#region packages/touch-effect/src/unity-runtime/pointer-events.ts
	var pointerEventTimeSeconds = (event, fallback) => Number.isFinite(event.timeStamp) && event.timeStamp > 0 ? event.timeStamp * .001 : fallback();
	var coalescedPointerEvents = (event) => {
		const entries = event.getCoalescedEvents?.() ?? [];
		return entries.length ? entries : [event];
	};
	//#endregion
	//#region packages/touch-effect/src/unity-runtime/input-controller.ts
	var createPointerInputController = (options) => {
		const captured = /* @__PURE__ */ new Set();
		let enabled = true;
		const release = (pointerId) => {
			captured.delete(pointerId);
			try {
				if (options.target.hasPointerCapture(pointerId)) options.target.releasePointerCapture(pointerId);
			} catch {}
		};
		const releaseAll = () => [...captured].forEach(release);
		const end = (pointerId) => {
			options.end(pointerId);
			release(pointerId);
		};
		const pointerDown = (event) => {
			if (!enabled || event.button !== 0) return;
			if (!options.begin(event.pointerId, event.clientX, event.clientY, pointerEventTimeSeconds(event, options.now)) || !options.getPointerCapture()) return;
			try {
				options.target.setPointerCapture(event.pointerId);
				captured.add(event.pointerId);
			} catch {}
		};
		const pointerMove = (event) => {
			if (!enabled) return;
			if ((event.pointerType === "mouse" || event.pointerType === "pen") && event.buttons === 0) {
				end(event.pointerId);
				return;
			}
			coalescedPointerEvents(event).forEach((entry) => options.move(event.pointerId, entry.clientX, entry.clientY, pointerEventTimeSeconds(entry, options.now)));
		};
		const pointerEnd = (event) => end(event.pointerId);
		const pointerLeave = (event) => {
			if (!captured.has(event.pointerId)) end(event.pointerId);
		};
		const blur = () => {
			options.endAll();
			releaseAll();
		};
		const bind = (add) => {
			const method = add ? "addEventListener" : "removeEventListener";
			options.listenTarget[method]("pointerdown", pointerDown);
			options.listenTarget[method]("pointermove", pointerMove);
			options.listenTarget[method]("pointerup", pointerEnd);
			options.listenTarget[method]("pointercancel", pointerEnd);
			options.listenTarget[method]("pointerleave", pointerLeave);
			options.target[method]("lostpointercapture", pointerEnd);
			window[method]("blur", blur);
		};
		bind(true);
		return {
			setEnabled: (value) => {
				enabled = value;
			},
			release,
			releaseAll,
			dispose: () => {
				enabled = false;
				releaseAll();
				bind(false);
			}
		};
	};
	//#endregion
	//#region packages/touch-effect/src/unity-runtime/bloom.ts
	var gammaToLinear = (value) => value <= .04045 ? value / 12.92 : Math.pow((value + .055) / 1.055, 2.4);
	var computeBloomLayout = (screenWidth, screenHeight, config) => {
		const ratio = clamp(config.anamorphicRatio, -1, 1);
		const width = Math.max(1, Math.floor(screenWidth / (2 + Math.min(ratio, 0))));
		const height = Math.max(1, Math.floor(screenHeight / (2 - Math.max(ratio, 0))));
		const logs = Math.log2(Math.max(width, height)) + Math.min(config.diffusion, 10) - 10;
		const logsInt = Math.floor(logs);
		return {
			width,
			height,
			iterations: Math.max(1, Math.min(16, logsInt)),
			sampleScale: .5 + logs - logsInt
		};
	};
	var computeThresholdVector = (threshold, softKnee) => {
		const linearThreshold = gammaToLinear(Math.max(0, threshold));
		const knee = linearThreshold * clamp(softKnee, 0, 1) + 1e-5;
		return [
			linearThreshold,
			linearThreshold - knee,
			knee * 2,
			.25 / knee
		];
	};
	var computeFinalBloomIntensity = (intensity) => Math.pow(2, Math.max(0, intensity) / 10) - 1;
	//#endregion
	//#region packages/touch-effect/src/unity-runtime/geometry.ts
	var geometryFromUnityMesh = (mesh) => ({
		position: new Float32Array(mesh.positions),
		uv: new Float32Array(mesh.uv),
		normal: new Float32Array(mesh.normals),
		tangent: new Float32Array(mesh.tangents),
		index: mesh.positions.length / 3 > 65535 ? new Uint32Array(mesh.indices) : new Uint16Array(mesh.indices)
	});
	var unityMeshById = (id) => {
		const mesh = unityFxSceneSnapshot.meshes.find((candidate) => candidate.id === id);
		if (!mesh) throw new Error(`Unity mesh ${id} is missing from the exported scene closure`);
		return geometryFromUnityMesh(mesh);
	};
	var unityMeshFrontFace = (id) => {
		const mesh = unityMeshById(id);
		let signedArea = 0;
		for (let index = 0; index < mesh.index.length; index += 3) {
			const a = mesh.index[index] * 3;
			const b = mesh.index[index + 1] * 3;
			const c = mesh.index[index + 2] * 3;
			signedArea += (mesh.position[b] - mesh.position[a]) * (mesh.position[c + 1] - mesh.position[a + 1]) - (mesh.position[b + 1] - mesh.position[a + 1]) * (mesh.position[c] - mesh.position[a]);
		}
		return signedArea < 0 ? "cw" : "ccw";
	};
	//#endregion
	//#region packages/touch-effect/src/unity-runtime/state.ts
	var createFxStore = () => ({
		gestures: [],
		nextId: 1
	});
	var randomSphere = (random) => {
		const z = random() * 2 - 1;
		const angle = random() * Math.PI * 2;
		const radius = Math.sqrt(Math.max(0, 1 - z * z));
		return [
			Math.cos(angle) * radius,
			Math.sin(angle) * radius,
			z
		];
	};
	var normalizedLerpDirection = (from, to, amount) => {
		const direction = [
			from[0] + (to[0] - from[0]) * amount,
			from[1] + (to[1] - from[1]) * amount,
			from[2] + (to[2] - from[2]) * amount
		];
		const length = Math.hypot(...direction) || 1;
		return [
			direction[0] / length,
			direction[1] / length,
			direction[2] / length
		];
	};
	var sampleShape = (system, root, random) => {
		const shape = system.shape;
		const transformScale = system.main.scalingMode === "Shape" ? 1 : system.transform.scale.x;
		let local = [
			shape.position.x,
			shape.position.y,
			shape.position.z
		];
		let direction = [
			0,
			0,
			1
		];
		let sphericalDirection = [
			0,
			0,
			1
		];
		if (shape.enabled && shape.shapeType === "Circle") {
			const angle = random() * Math.PI * 2;
			local = [
				shape.position.x + Math.cos(angle) * shape.scale.x,
				shape.position.y + Math.sin(angle) * shape.scale.y,
				shape.position.z
			];
			direction = [
				Math.cos(angle),
				Math.sin(angle),
				0
			];
			sphericalDirection = direction;
		}
		if (shape.randomDirectionAmount > 0) direction = normalizedLerpDirection(direction, randomSphere(random), shape.randomDirectionAmount);
		if (shape.sphericalDirectionAmount > 0) direction = normalizedLerpDirection(direction, sphericalDirection, shape.sphericalDirectionAmount);
		return {
			position: [
				root[0] + system.transform.position.x + local[0] * transformScale,
				root[1] + system.transform.position.y + local[1] * transformScale,
				root[2] + system.transform.position.z + local[2] * transformScale
			],
			direction
		};
	};
	var spawnParticle = (instance, root, time, random) => {
		if (instance.particles.length >= instance.data.main.maxParticles) return false;
		const system = instance.data;
		const normalizedSystemTime = system.main.duration > 0 ? (time - instance.startTime - instance.startDelay) / system.main.duration % 1 : 0;
		const shape = sampleShape(system, root, random);
		const lifetime = Math.max(1e-4, evaluateMinMaxCurve(system.main.startLifetime, normalizedSystemTime, random()));
		const scale = system.main.scalingMode === "Local" ? system.transform.scale.x : 1;
		const speed = evaluateMinMaxCurve(system.main.startSpeed, normalizedSystemTime, random()) * scale;
		const localPosition = system.main.simulationSpace === "World" ? shape.position : [
			shape.position[0] - root[0],
			shape.position[1] - root[1],
			shape.position[2] - root[2]
		];
		instance.particles.push({
			position: localPosition,
			velocity: [
				shape.direction[0] * speed,
				shape.direction[1] * speed,
				shape.direction[2] * speed
			],
			startTime: time,
			lifetime,
			startSize: evaluateMinMaxCurve(system.main.startSize, normalizedSystemTime, random()) * scale,
			startRotation: evaluateMinMaxCurve(system.main.startRotation, normalizedSystemTime, random()),
			startColor: evaluateMinMaxGradient(system.main.startColor, normalizedSystemTime, random()),
			sizeRandom: random(),
			rotationRandom: random(),
			colorRandom: random(),
			frameRandom: random(),
			startFrame: system.textureSheetAnimation.enabled ? evaluateMinMaxCurve(system.textureSheetAnimation.startFrame, normalizedSystemTime, random()) : 0,
			customRandom: Array.from({ length: Math.max(4, system.customData.componentCount) }, () => random())
		});
		return true;
	};
	var emitCount = (instance, root, time, count, random) => {
		let emitted = 0;
		for (let index = 0; index < count; index += 1) if (spawnParticle(instance, root, time, random)) emitted += 1;
		return emitted;
	};
	var relativeSimulationTime = (instance, time) => Math.max(0, time - instance.startTime - instance.startDelay) * instance.data.main.simulationSpeed;
	var processBursts = (instance, root, from, to, random) => {
		const system = instance.data;
		if (!system.emission.enabled || !instance.emitting) return;
		const duration = Math.max(system.main.duration, 1e-4);
		const maxLoop = system.main.loop ? Math.floor(to / duration) : 0;
		for (let loop = 0; loop <= maxLoop; loop += 1) {
			if (!system.main.loop && loop > 0) break;
			for (let burstIndex = 0; burstIndex < system.emission.bursts.length; burstIndex += 1) {
				const burst = system.emission.bursts[burstIndex];
				for (let cycle = 0; cycle < burst.cycleCount; cycle += 1) {
					const at = loop * duration + burst.time + cycle * burst.repeatInterval;
					const key = `${loop}:${burstIndex}:${cycle}`;
					if (at < from - 1e-7 || at > to + 1e-7 || instance.emittedBurstCycles.has(key)) continue;
					instance.emittedBurstCycles.add(key);
					if (random() <= burst.probability) {
						const count = Math.max(0, Math.floor(evaluateMinMaxCurve(burst.count, at / duration, random()) + 1e-6));
						emitCount(instance, root, instance.startTime + instance.startDelay + at / system.main.simulationSpeed, count, random);
					}
				}
			}
		}
	};
	var processRateOverTime = (instance, root, from, to, random) => {
		if (!instance.emitting || !instance.data.emission.enabled || to <= from) return;
		const system = instance.data;
		const duration = Math.max(system.main.duration, 1e-4);
		const normalized = (from + to) * .5 / duration % 1;
		const rate = Math.max(0, evaluateMinMaxCurve(system.emission.rateOverTime, normalized, random()));
		instance.rateAccumulator += rate * (to - from);
		const count = Math.floor(instance.rateAccumulator);
		if (count <= 0) return;
		instance.rateAccumulator -= count;
		for (let index = 0; index < count; index += 1) {
			const progress = (index + 1) / count;
			const simulationAt = from + (to - from) * progress;
			emitCount(instance, root, instance.startTime + instance.startDelay + simulationAt / system.main.simulationSpeed, 1, random);
		}
	};
	var updateParticleSystem = (instance, root, time, random) => {
		const from = relativeSimulationTime(instance, instance.lastUpdateTime);
		const to = relativeSimulationTime(instance, time);
		const duration = instance.data.main.duration;
		const emissionEnd = instance.data.main.loop ? to : Math.min(to, duration);
		const emissionStart = instance.data.main.loop ? from : Math.min(from, duration);
		processBursts(instance, root, emissionStart, emissionEnd, random);
		processRateOverTime(instance, root, emissionStart, emissionEnd, random);
		if (!instance.data.main.loop && to >= duration) instance.emitting = false;
		instance.particles = instance.particles.filter((particle) => (time - particle.startTime) * instance.data.main.simulationSpeed <= particle.lifetime + 1e-7);
		instance.playing = instance.emitting || instance.particles.length > 0;
		instance.lastUpdateTime = time;
		instance.position = [...root];
	};
	var createParticleSystemInstance = (data, root, time, random) => {
		const instance = {
			data,
			particles: [],
			startTime: time,
			lastUpdateTime: time,
			startDelay: Math.max(0, evaluateMinMaxCurve(data.main.startDelay, 0, random())),
			emitting: true,
			playing: true,
			rateAccumulator: 0,
			distanceAccumulator: 0,
			emittedBurstCycles: /* @__PURE__ */ new Set(),
			position: [...root]
		};
		updateParticleSystem(instance, root, time, random);
		return instance;
	};
	var emitDistance = (system, from, to, fromTime, toTime, random) => {
		if (!system.emitting || !system.data.emission.enabled) return;
		const distance = Math.hypot(to[0] - from[0], to[1] - from[1], to[2] - from[2]);
		if (distance <= 0) return;
		const normalized = relativeSimulationTime(system, toTime) / Math.max(system.data.main.duration, 1e-4) % 1;
		const rate = Math.max(0, evaluateMinMaxCurve(system.data.emission.rateOverDistance, normalized, random()));
		if (rate <= 0) return;
		const interval = 1 / rate;
		let cursor = interval - system.distanceAccumulator;
		while (cursor <= distance + 1e-9) {
			const t = cursor / distance;
			emitCount(system, [
				from[0] + (to[0] - from[0]) * t,
				from[1] + (to[1] - from[1]) * t,
				from[2] + (to[2] - from[2]) * t
			], fromTime + Math.max(0, toTime - fromTime) * t, 1, random);
			cursor += interval;
		}
		system.distanceAccumulator = (system.distanceAccumulator + distance) % interval;
	};
	var beginFxGesture = (store, config, time, pointerId, x, y, random) => {
		const root = [
			x,
			y,
			0
		];
		const head = {
			x,
			y,
			z: 0,
			time,
			distance: 0
		};
		const gesture = {
			id: store.nextId++,
			pointerId,
			position: [...root],
			origin: [...root],
			startTime: time,
			lastMoveTime: time,
			appending: pointerId !== null,
			moved: false,
			totalDistance: 0,
			particleSystems: config.scene.particles.map((system) => createParticleSystemInstance(system, root, time, random)),
			trail: pointerId === null ? [] : [{ ...head }],
			trailHead: head
		};
		if (pointerId === null) gesture.particleSystems.forEach((system) => {
			system.emitting = false;
		});
		store.gestures.push(gesture);
		return gesture;
	};
	var findAppendingGesture = (store, pointerId) => [...store.gestures].reverse().find((gesture) => gesture.pointerId === pointerId && gesture.appending);
	var appendFxGesture = (store, config, time, pointerId, x, y, random) => {
		const gesture = findAppendingGesture(store, pointerId);
		if (!gesture) return false;
		const from = [...gesture.position];
		const to = [
			x,
			y,
			0
		];
		const distance = Math.hypot(x - from[0], y - from[1]);
		const fromTime = gesture.lastMoveTime;
		gesture.lastMoveTime = Math.max(fromTime, time);
		if (distance <= 0) return false;
		gesture.totalDistance += distance;
		gesture.position = to;
		const crossedThreshold = !gesture.moved && Math.hypot(x - gesture.origin[0], y - gesture.origin[1]) >= config.input.slideDistanceThreshold;
		gesture.moved ||= crossedThreshold;
		if (!gesture.moved) return false;
		const emissionFrom = crossedThreshold ? [...gesture.origin] : from;
		const emissionFromTime = crossedThreshold ? gesture.startTime : fromTime;
		gesture.particleSystems.forEach((system) => emitDistance(system, emissionFrom, to, emissionFromTime, gesture.lastMoveTime, random));
		gesture.trailHead = {
			x,
			y,
			z: 0,
			time,
			distance: gesture.totalDistance
		};
		const last = gesture.trail[gesture.trail.length - 1];
		if (!last || Math.hypot(x - last.x, y - last.y) >= config.scene.trail.minVertexDistance) gesture.trail.push({ ...gesture.trailHead });
		return true;
	};
	var endFxGesture = (store, pointerId) => {
		const gesture = findAppendingGesture(store, pointerId);
		if (!gesture) return;
		gesture.appending = false;
		gesture.particleSystems.forEach((system) => {
			system.emitting = false;
		});
	};
	var endAllFxGestures = (store) => store.gestures.forEach((gesture) => {
		gesture.appending = false;
		gesture.particleSystems.forEach((system) => {
			system.emitting = false;
		});
	});
	var updateFxStore = (store, config, time, random) => {
		for (const gesture of store.gestures) {
			gesture.particleSystems.forEach((system) => updateParticleSystem(system, gesture.position, time, random));
			gesture.trail = gesture.trail.filter((point) => time - point.time <= config.scene.trail.time);
		}
		store.gestures = store.gestures.filter((gesture) => gesture.appending || gesture.particleSystems.some((system) => system.playing) || gesture.trail.length > 0);
	};
	var hasVisibleFx = (store) => store.gestures.some((gesture) => gesture.particleSystems.some((system) => system.particles.length > 0) || gesture.moved && gesture.trail.length > 1);
	var shiftFxStoreTime = (store, seconds) => {
		if (seconds <= 0) return;
		store.gestures.forEach((gesture) => {
			gesture.startTime += seconds;
			gesture.lastMoveTime += seconds;
			gesture.trailHead.time += seconds;
			gesture.trail.forEach((point) => {
				point.time += seconds;
			});
			gesture.particleSystems.forEach((system) => {
				system.startTime += seconds;
				system.lastUpdateTime += seconds;
				system.particles.forEach((particle) => {
					particle.startTime += seconds;
				});
			});
		});
	};
	var evaluateParticle = (system, particle, root, time) => {
		const data = system.data;
		const age = Math.max(0, (time - particle.startTime) * data.main.simulationSpeed);
		const progress = Math.min(1, age / particle.lifetime);
		const origin = data.main.simulationSpace === "World" ? particle.position : [
			root[0] + particle.position[0],
			root[1] + particle.position[1],
			root[2] + particle.position[2]
		];
		const size = particle.startSize * (data.sizeOverLifetime.enabled ? evaluateMinMaxCurve(data.sizeOverLifetime.size, progress, particle.sizeRandom) : 1);
		const rotation = particle.startRotation + (data.rotationOverLifetime.enabled ? particle.lifetime * integrateMinMaxCurve(data.rotationOverLifetime.z, 0, progress, particle.rotationRandom) : 0);
		const lifetimeColor = data.colorOverLifetime.enabled ? evaluateMinMaxGradient(data.colorOverLifetime.color, progress, particle.colorRandom) : {
			r: 1,
			g: 1,
			b: 1,
			a: 1
		};
		const frame = data.textureSheetAnimation.enabled ? Math.floor(((particle.startFrame + evaluateMinMaxCurve(data.textureSheetAnimation.frameOverTime, progress, particle.frameRandom) * data.textureSheetAnimation.cycleCount) % 1 + 1) % 1 * data.textureSheetAnimation.tilesX * data.textureSheetAnimation.tilesY) : 0;
		return {
			position: [
				origin[0] + particle.velocity[0] * age,
				origin[1] + particle.velocity[1] * age,
				origin[2] + particle.velocity[2] * age
			],
			progress,
			size,
			rotation,
			color: multiplyColor(particle.startColor, lifetimeColor),
			frame,
			custom: data.customData.enabled ? data.customData.vectors.map((curve, index) => evaluateMinMaxCurve(curve, progress, particle.customRandom[index])) : [
				0,
				0,
				0,
				0
			]
		};
	};
	var clientToWorld = (clientX, clientY, rect) => ({
		x: (clientX - rect.left - rect.width * .5) / Math.max(rect.height, 1),
		y: (rect.height * .5 - (clientY - rect.top)) / Math.max(rect.height, 1)
	});
	var localToWorld = (x, y, width, height) => ({
		x: (x - width * .5) / Math.max(height, 1),
		y: (height * .5 - y) / Math.max(height, 1)
	});
	//#endregion
	//#region packages/touch-effect/src/unity-runtime/shaders/core.frag
	var core_default = `precision highp float;

uniform sampler2D uTexture;
uniform vec4 uParticleColor;
uniform vec4 uMaterialColor;
uniform float uMultiply;
uniform float uRgbRgba;
uniform float uIgnoreMainTextureRgb;
uniform vec3 uLayerTint;
uniform float uLayerIntensity;
uniform float uLayerOpacity;

varying vec2 vUv;

vec3 applyTint(vec3 source, vec3 tint) {
  float tintMax = max(max(tint.r, tint.g), tint.b);
  float tintMin = min(min(tint.r, tint.g), tint.b);
  float saturation = tintMax > 0.0 ? (tintMax - tintMin) / tintMax : 0.0;
  float brightness = max(max(source.r, source.g), source.b);
  return mix(source * tintMax, brightness * tint, saturation);
}

void main() {
  vec4 sampleColor = texture2D(uTexture, vUv);
  float channel = uRgbRgba != 0.0 ? sampleColor.a : sampleColor.r;
  vec3 textureRgb = uIgnoreMainTextureRgb != 0.0 ? vec3(1.0) : sampleColor.rgb;
  vec3 rgb = textureRgb * uParticleColor.rgb * (uMaterialColor.rgb * uMultiply * channel);
  float alpha = clamp(channel * uParticleColor.a * uMaterialColor.a * uMultiply, 0.0, 1.0);
  rgb = applyTint(rgb, uLayerTint) * uLayerIntensity * uLayerOpacity;
  alpha *= uLayerOpacity;
  gl_FragColor = vec4(rgb, alpha);
}`;
	//#endregion
	//#region packages/touch-effect/src/unity-runtime/shaders/dissolve.frag
	var dissolve_default = `precision highp float;

uniform sampler2D uTexture;
uniform vec4 uParticleColor;
uniform vec4 uMaterialColor;
uniform float uDissolve;
uniform vec3 uLayerTint;
uniform float uLayerIntensity;
uniform float uLayerOpacity;

varying vec2 vUv;

vec3 applyTint(vec3 source, vec3 tint) {
  float tintMax = max(max(tint.r, tint.g), tint.b);
  float tintMin = min(min(tint.r, tint.g), tint.b);
  float saturation = tintMax > 0.0 ? (tintMax - tintMin) / tintMax : 0.0;
  float brightness = max(max(source.r, source.g), source.b);
  return mix(source * tintMax, brightness * tint, saturation);
}

void main() {
  vec4 sampleColor = texture2D(uTexture, vUv);
  float alpha = sampleColor.a * uParticleColor.a * uMaterialColor.a;
  if (alpha < uDissolve) discard;
  vec3 rgb = sampleColor.rgb * uMaterialColor.rgb * uParticleColor.rgb;
  rgb = applyTint(rgb, uLayerTint) * uLayerIntensity;
  gl_FragColor = vec4(rgb, alpha * uLayerOpacity);
}`;
	//#endregion
	//#region packages/touch-effect/src/unity-runtime/shaders/sprite.frag
	var sprite_default = `precision highp float;

uniform sampler2D uTexture;
uniform vec4 uParticleColor;
uniform vec4 uMaterialColor;
uniform vec3 uLayerTint;
uniform float uLayerIntensity;
uniform float uLayerOpacity;
varying vec2 vUv;

vec3 applyTint(vec3 source, vec3 tint) {
  float tintMax = max(max(tint.r, tint.g), tint.b);
  float tintMin = min(min(tint.r, tint.g), tint.b);
  float saturation = tintMax > 0.0 ? (tintMax - tintMin) / tintMax : 0.0;
  float brightness = max(max(source.r, source.g), source.b);
  return mix(source * tintMax, brightness * tint, saturation);
}

void main() {
  vec4 sampleColor = texture2D(uTexture, vUv);
  vec3 rgb = sampleColor.rgb * uParticleColor.rgb * uMaterialColor.rgb;
  rgb *= uParticleColor.a * sampleColor.a;
  float alpha = clamp(sampleColor.a * uParticleColor.a * uMaterialColor.a, 0.0, 1.0);
  rgb = applyTint(rgb, uLayerTint) * uLayerIntensity * uLayerOpacity;
  alpha *= uLayerOpacity;
  gl_FragColor = vec4(rgb, alpha);
}`;
	//#endregion
	//#region packages/touch-effect/src/unity-runtime/shaders/world.vert
	var world_default = `precision highp float;

attribute vec3 position;
attribute vec2 uv;

uniform vec2 uOrigin;
uniform vec2 uViewport;
uniform float uScale;
uniform float uRotation;
uniform vec4 uUvRect;

varying vec2 vUv;

void main() {
  float c = cos(uRotation);
  float s = sin(uRotation);
  vec2 local = mat2(c, s, -s, c) * position.xy * uScale;
  vec2 world = uOrigin + local;
  float aspect = max(uViewport.x / max(uViewport.y, 1.0), 0.0001);
  gl_Position = vec4(world.x / (aspect * 0.5), world.y / 0.5, position.z, 1.0);
  vUv = uUvRect.xy + uv * uUvRect.zw;
}`;
	//#endregion
	//#region packages/touch-effect/src/unity-runtime/particle-renderer.ts
	var firstTextureId$1 = (material) => material.textureIds[0]?.split("=")[1];
	var parseTextureId$1 = (material, property) => material.textureIds.find((entry) => entry.startsWith(`${property}=`))?.slice(property.length + 1);
	var linearVertexColor = (color, convert) => convert ? [
		gammaToLinear(color.r),
		gammaToLinear(color.g),
		gammaToLinear(color.b),
		color.a
	] : [
		color.r,
		color.g,
		color.b,
		color.a
	];
	var createParticleRenderer = (renderer, config, textureById, dimensions, getTime) => {
		const gl = renderer.gl;
		const quadGeometry = new Geometry(gl, {
			position: {
				size: 3,
				data: new Float32Array([
					-.5,
					-.5,
					0,
					.5,
					-.5,
					0,
					-.5,
					.5,
					0,
					.5,
					.5,
					0
				])
			},
			uv: {
				size: 2,
				data: new Float32Array([
					0,
					0,
					1,
					0,
					0,
					1,
					1,
					1
				])
			},
			index: { data: new Uint16Array([
				0,
				1,
				2,
				2,
				1,
				3
			]) }
		});
		const meshGeometries = /* @__PURE__ */ new Map();
		const meshFrontFaces = /* @__PURE__ */ new Map();
		const particleMeshes = /* @__PURE__ */ new Map();
		const getGeometry = (system) => {
			if (system.renderer.renderMode !== "Mesh") return quadGeometry;
			const id = system.renderer.meshId;
			if (!meshGeometries.has(id)) {
				const source = unityMeshById(id);
				meshGeometries.set(id, new Geometry(gl, {
					position: {
						size: 3,
						data: source.position
					},
					uv: {
						size: 2,
						data: source.uv
					},
					index: { data: source.index }
				}));
			}
			return meshGeometries.get(id);
		};
		const additiveUniforms = {
			uOrigin: { value: [0, 0] },
			uViewport: { value: [1, 1] },
			uScale: { value: 1 },
			uRotation: { value: 0 },
			uUvRect: { value: [
				0,
				0,
				1,
				1
			] },
			uTexture: { value: null },
			uParticleColor: { value: [
				1,
				1,
				1,
				1
			] },
			uMaterialColor: { value: [
				1,
				1,
				1,
				1
			] },
			uLayerTint: { value: [
				1,
				1,
				1
			] },
			uLayerIntensity: { value: 1 },
			uLayerOpacity: { value: 1 }
		};
		const alphaUniforms = {
			...additiveUniforms,
			uMultiply: { value: 1 },
			uRgbRgba: { value: 0 },
			uIgnoreMainTextureRgb: { value: 0 }
		};
		const dissolveUniforms = {
			...additiveUniforms,
			uDissolve: { value: 0 }
		};
		const makeProgram = (fragment, uniforms) => new Program(gl, {
			vertex: world_default,
			fragment,
			uniforms,
			transparent: true,
			depthTest: true,
			depthWrite: false,
			depthFunc: gl.LEQUAL,
			cullFace: gl.BACK
		});
		const additiveProgram = makeProgram(sprite_default, additiveUniforms);
		additiveProgram.setBlendFunc(gl.ONE, gl.ONE);
		const alphaProgram = makeProgram(core_default, alphaUniforms);
		alphaProgram.setBlendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
		const dissolveProgram = makeProgram(dissolve_default, dissolveUniforms);
		dissolveProgram.setBlendFunc(gl.SRC_ALPHA, gl.ONE);
		const setRasterState = (program, material) => {
			program.depthTest = material.zTest !== 8;
			program.depthWrite = material.zWrite !== 0;
			program.depthFunc = material.zTest === 4 ? gl.LEQUAL : gl.ALWAYS;
			program.cullFace = material.cull === 0 ? false : material.cull === 1 ? gl.FRONT : gl.BACK;
		};
		const render = (gesture, system) => {
			const data = system.data;
			const material = data.renderer.material;
			if (!data.renderer.enabled || !material) return;
			let program;
			let uniforms;
			if (material.shader.endsWith("/AlphaBlendAdd")) {
				program = alphaProgram;
				uniforms = alphaUniforms;
			} else if (material.shader.endsWith("/TriangleDissolve")) {
				program = dissolveProgram;
				uniforms = dissolveUniforms;
			} else {
				program = additiveProgram;
				uniforms = additiveUniforms;
			}
			setRasterState(program, material);
			if (data.renderer.renderMode === "Mesh") {
				if (!meshFrontFaces.has(data.renderer.meshId)) meshFrontFaces.set(data.renderer.meshId, unityMeshFrontFace(data.renderer.meshId));
				program.frontFace = meshFrontFaces.get(data.renderer.meshId) === "cw" ? gl.CW : gl.CCW;
			} else program.frontFace = gl.CCW;
			const textureProperty = material.shader.endsWith("/TriangleDissolve") ? "Texture2D_59799BE" : "_Texture";
			uniforms.uTexture.value = textureById.get(parseTextureId$1(material, textureProperty) ?? firstTextureId$1(material) ?? "") ?? null;
			uniforms.uMaterialColor.value = [
				material.color.r,
				material.color.g,
				material.color.b,
				material.color.a
			];
			const appearance = config.layerAppearance[data.id] ?? {
				tint: {
					r: 1,
					g: 1,
					b: 1
				},
				intensity: 1,
				opacity: 1
			};
			const tint = appearance.tint;
			uniforms.uLayerTint.value = config.scene.activeColorSpace === "Linear" ? [
				gammaToLinear(tint.r),
				gammaToLinear(tint.g),
				gammaToLinear(tint.b)
			] : [
				tint.r,
				tint.g,
				tint.b
			];
			uniforms.uLayerIntensity.value = appearance.intensity;
			uniforms.uLayerOpacity.value = appearance.opacity;
			if (program === alphaProgram) {
				alphaUniforms.uMultiply.value = material.multiply;
				alphaUniforms.uRgbRgba.value = material.rgbRgba;
				alphaUniforms.uIgnoreMainTextureRgb.value = material.ignoreMainTextureRgb;
			}
			const key = `${data.id}:${program.id}`;
			let mesh = particleMeshes.get(key);
			if (!mesh) {
				mesh = new Mesh(gl, {
					geometry: getGeometry(data),
					program
				});
				mesh.frustumCulled = false;
				particleMeshes.set(key, mesh);
			}
			for (const particle of system.particles) {
				const evaluated = evaluateParticle(system, particle, gesture.position, getTime());
				uniforms.uOrigin.value = [evaluated.position[0], evaluated.position[1]];
				uniforms.uViewport.value = [dimensions.cssWidth, dimensions.cssHeight];
				uniforms.uScale.value = evaluated.size;
				uniforms.uRotation.value = evaluated.rotation;
				const tilesX = data.textureSheetAnimation.enabled ? Math.max(1, data.textureSheetAnimation.tilesX) : 1;
				const tilesY = data.textureSheetAnimation.enabled ? Math.max(1, data.textureSheetAnimation.tilesY) : 1;
				const column = evaluated.frame % tilesX;
				const row = Math.floor(evaluated.frame / tilesX) % tilesY;
				uniforms.uUvRect.value = [
					column / tilesX,
					row / tilesY,
					1 / tilesX,
					1 / tilesY
				];
				uniforms.uParticleColor.value = linearVertexColor(evaluated.color, data.renderer.applyActiveColorSpace && config.scene.activeColorSpace === "Linear");
				if (program === dissolveProgram) dissolveUniforms.uDissolve.value = evaluated.custom[0] ?? 0;
				mesh.draw();
			}
		};
		const dispose = () => {
			quadGeometry.remove();
			meshGeometries.forEach((geometry) => geometry.remove());
			particleMeshes.clear();
			[
				additiveProgram,
				alphaProgram,
				dissolveProgram
			].forEach((program) => program.remove());
		};
		return {
			render,
			dispose
		};
	};
	//#endregion
	//#region packages/touch-effect/src/unity-runtime/shaders/bloom-downsample.frag
	var bloom_downsample_default = `precision highp float;
uniform sampler2D uMainTexture;
uniform vec2 uMainTexel;
varying vec2 vUv;
void main() {
  vec2 d = uMainTexel;
  gl_FragColor = (texture2D(uMainTexture, vUv + d * vec2(-1.0, -1.0))
    + texture2D(uMainTexture, vUv + d * vec2(1.0, -1.0))
    + texture2D(uMainTexture, vUv + d * vec2(-1.0, 1.0))
    + texture2D(uMainTexture, vUv + d * vec2(1.0, 1.0))) * 0.25;
}`;
	//#endregion
	//#region packages/touch-effect/src/unity-runtime/shaders/bloom-final.frag
	var bloom_final_default = `precision highp float;
uniform sampler2D uMainTexture;
uniform sampler2D uBloomTexture;
uniform vec2 uBloomTexel;
uniform float uSampleScale;
uniform float uIntensity;
uniform vec3 uBloomColor;
varying vec2 vUv;
void main() {
  vec2 d = uBloomTexel * uSampleScale * 0.5;
  vec3 bloom = (texture2D(uBloomTexture, vUv + d * vec2(-1.0, -1.0)).rgb
    + texture2D(uBloomTexture, vUv + d * vec2(1.0, -1.0)).rgb
    + texture2D(uBloomTexture, vUv + d * vec2(-1.0, 1.0)).rgb
    + texture2D(uBloomTexture, vUv + d * vec2(1.0, 1.0)).rgb) * 0.25;
  vec4 source = texture2D(uMainTexture, vUv);
  source.rgb += bloom * uIntensity * uBloomColor;
  gl_FragColor = source;
}`;
	//#endregion
	//#region packages/touch-effect/src/unity-runtime/shaders/bloom-prefilter.frag
	var bloom_prefilter_default = `precision highp float;
uniform sampler2D uMainTexture;
uniform vec2 uMainTexel;
uniform vec4 uThreshold;
uniform float uClamp;
varying vec2 vUv;

vec4 box4(vec2 uv, vec2 offset) {
  vec2 d = uMainTexel * offset;
  return (texture2D(uMainTexture, uv + d * vec2(-1.0, -1.0))
    + texture2D(uMainTexture, uv + d * vec2(1.0, -1.0))
    + texture2D(uMainTexture, uv + d * vec2(-1.0, 1.0))
    + texture2D(uMainTexture, uv + d * vec2(1.0, 1.0))) * 0.25;
}

void main() {
  vec4 color = min(box4(vUv, vec2(1.0)), vec4(min(65504.0, uClamp)));
  float brightness = max(color.r, max(color.g, color.b));
  float soft = clamp(brightness - uThreshold.y, 0.0, uThreshold.z);
  soft = soft * soft * uThreshold.w;
  float contribution = max(brightness - uThreshold.x, soft) / max(brightness, 0.0001);
  gl_FragColor = color * contribution;
}`;
	//#endregion
	//#region packages/touch-effect/src/unity-runtime/shaders/bloom-upsample.frag
	var bloom_upsample_default = `precision highp float;
uniform sampler2D uMainTexture;
uniform sampler2D uBloomTexture;
uniform vec2 uMainTexel;
uniform float uSampleScale;
varying vec2 vUv;
void main() {
  vec2 d = uMainTexel * uSampleScale * 0.5;
  vec4 highMip = (texture2D(uMainTexture, vUv + d * vec2(-1.0, -1.0))
    + texture2D(uMainTexture, vUv + d * vec2(1.0, -1.0))
    + texture2D(uMainTexture, vUv + d * vec2(-1.0, 1.0))
    + texture2D(uMainTexture, vUv + d * vec2(1.0, 1.0))) * 0.25;
  gl_FragColor = highMip + texture2D(uBloomTexture, vUv);
}`;
	//#endregion
	//#region packages/touch-effect/src/unity-runtime/shaders/copy.frag
	var copy_default = `precision highp float;
uniform sampler2D uMainTexture;
uniform float uEncodeSrgb;
uniform vec3 uAppearanceTint;
uniform float uAppearanceIntensity;
uniform float uAppearanceOpacity;
varying vec2 vUv;

vec3 linearToSrgb(vec3 value) {
  vec3 low = value * 12.92;
  vec3 high = 1.055 * pow(max(value, vec3(0.0)), vec3(1.0 / 2.4)) - 0.055;
  return mix(low, high, step(vec3(0.0031308), value));
}

vec3 applyTint(vec3 source, vec3 tint) {
  float tintMax = max(max(tint.r, tint.g), tint.b);
  float tintMin = min(min(tint.r, tint.g), tint.b);
  float saturation = tintMax > 0.0 ? (tintMax - tintMin) / tintMax : 0.0;
  float brightness = max(max(source.r, source.g), source.b);
  return mix(source * tintMax, brightness * tint, saturation);
}

void main() {
  vec4 color = texture2D(uMainTexture, vUv);
  color.rgb = applyTint(color.rgb, uAppearanceTint) * uAppearanceIntensity;
  if (uEncodeSrgb != 0.0) color.rgb = linearToSrgb(color.rgb);
  
  
  
  color.a = clamp(max(max(color.r, color.g), color.b), 0.0, 1.0) * uAppearanceOpacity;
  color.rgb *= uAppearanceOpacity;
  gl_FragColor = color;
}`;
	//#endregion
	//#region packages/touch-effect/src/unity-runtime/shaders/fullscreen.vert
	var fullscreen_default = `precision highp float;
attribute vec2 position;
attribute vec2 uv;
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position, 0.0, 1.0);
}`;
	//#endregion
	//#region packages/touch-effect/src/unity-runtime/post-process.ts
	var setViewport$1 = (renderer, width, height) => {
		renderer.gl.viewport(0, 0, width, height);
		Object.assign(renderer.state.viewport, {
			x: 0,
			y: 0,
			width,
			height
		});
	};
	var clear$1 = (gl) => {
		gl.clearColor(0, 0, 0, 0);
		gl.clear(gl.COLOR_BUFFER_BIT);
	};
	var createPostProcessPipeline = (renderer, config, renderTargetOptions) => {
		const gl = renderer.gl;
		const isWebgl2 = renderer.isWebgl2;
		const geometry = new Triangle(gl);
		const copyUniforms = {
			uMainTexture: { value: null },
			uEncodeSrgb: { value: config.scene.activeColorSpace === "Linear" ? 1 : 0 },
			uAppearanceTint: { value: [
				1,
				1,
				1
			] },
			uAppearanceIntensity: { value: 1 },
			uAppearanceOpacity: { value: 1 }
		};
		const copyProgram = new Program(gl, {
			vertex: fullscreen_default,
			fragment: copy_default,
			uniforms: copyUniforms,
			depthTest: false,
			depthWrite: false
		});
		const copyMesh = new Mesh(gl, {
			geometry,
			program: copyProgram
		});
		const prefilterUniforms = {
			uMainTexture: { value: null },
			uMainTexel: { value: [1, 1] },
			uThreshold: { value: [
				1,
				1,
				2e-5,
				25e3
			] },
			uClamp: { value: 65472 }
		};
		const prefilterProgram = new Program(gl, {
			vertex: fullscreen_default,
			fragment: bloom_prefilter_default,
			uniforms: prefilterUniforms,
			depthTest: false,
			depthWrite: false
		});
		const prefilterMesh = new Mesh(gl, {
			geometry,
			program: prefilterProgram
		});
		const downUniforms = {
			uMainTexture: { value: null },
			uMainTexel: { value: [1, 1] }
		};
		const downProgram = new Program(gl, {
			vertex: fullscreen_default,
			fragment: bloom_downsample_default,
			uniforms: downUniforms,
			depthTest: false,
			depthWrite: false
		});
		const downMesh = new Mesh(gl, {
			geometry,
			program: downProgram
		});
		const upUniforms = {
			uMainTexture: { value: null },
			uBloomTexture: { value: null },
			uMainTexel: { value: [1, 1] },
			uSampleScale: { value: 1 }
		};
		const upProgram = new Program(gl, {
			vertex: fullscreen_default,
			fragment: bloom_upsample_default,
			uniforms: upUniforms,
			depthTest: false,
			depthWrite: false
		});
		const upMesh = new Mesh(gl, {
			geometry,
			program: upProgram
		});
		const finalUniforms = {
			uMainTexture: { value: null },
			uBloomTexture: { value: null },
			uBloomTexel: { value: [1, 1] },
			uSampleScale: { value: 1 },
			uIntensity: { value: 1 },
			uBloomColor: { value: [
				1,
				1,
				1
			] }
		};
		const finalProgram = new Program(gl, {
			vertex: fullscreen_default,
			fragment: bloom_final_default,
			uniforms: finalUniforms,
			depthTest: false,
			depthWrite: false,
			transparent: true
		});
		finalProgram.setBlendFunc(gl.ONE, gl.ZERO);
		const finalMesh = new Mesh(gl, {
			geometry,
			program: finalProgram
		});
		const compositeTarget = new RenderTarget(gl, {
			...renderTargetOptions,
			depth: false
		});
		const bloomOptions = {
			width: 1,
			height: 1,
			depth: false,
			stencil: false,
			wrapS: gl.CLAMP_TO_EDGE,
			wrapT: gl.CLAMP_TO_EDGE,
			minFilter: gl.LINEAR,
			magFilter: gl.LINEAR,
			format: gl.RGBA,
			type: gl.UNSIGNED_BYTE
		};
		if (isWebgl2) bloomOptions.internalFormat = gl.SRGB8_ALPHA8;
		const bloomDown = [];
		const bloomUp = [];
		const targetAt = (list, index) => {
			if (!list[index]) list[index] = new RenderTarget(gl, bloomOptions);
			return list[index];
		};
		const ensureSize = (target, width, height) => {
			width = Math.max(1, Math.floor(width));
			height = Math.max(1, Math.floor(height));
			if (target.width !== width || target.height !== height) target.setSize(width, height);
		};
		const drawTo = (target, width, height, mesh) => {
			renderer.bindFramebuffer(target);
			setViewport$1(renderer, width, height);
			clear$1(gl);
			mesh.draw();
		};
		const copyToCanvas = (texture, width, height) => {
			const toSceneColor = (value) => config.scene.activeColorSpace === "Linear" ? gammaToLinear(value) : value;
			copyUniforms.uAppearanceTint.value = [
				toSceneColor(config.appearance.tint.r),
				toSceneColor(config.appearance.tint.g),
				toSceneColor(config.appearance.tint.b)
			];
			copyUniforms.uAppearanceIntensity.value = config.appearance.intensity;
			copyUniforms.uAppearanceOpacity.value = config.appearance.opacity;
			copyUniforms.uMainTexture.value = texture;
			drawTo(void 0, width, height, copyMesh);
		};
		const render = (sceneTarget, width, height) => {
			if (!config.scene.bloom.enabled) {
				copyToCanvas(sceneTarget.texture, width, height);
				return;
			}
			const bloom = config.scene.bloom;
			const layout = computeBloomLayout(width, height, bloom);
			const threshold = computeThresholdVector(bloom.threshold, bloom.softKnee);
			let currentTexture = sceneTarget.texture;
			let currentWidth = sceneTarget.width;
			let currentHeight = sceneTarget.height;
			for (let index = 0; index < layout.iterations; index += 1) {
				const output = targetAt(bloomDown, index);
				ensureSize(output, Math.max(1, layout.width >> index), Math.max(1, layout.height >> index));
				if (index === 0) {
					prefilterUniforms.uMainTexture.value = currentTexture;
					prefilterUniforms.uMainTexel.value = [1 / currentWidth, 1 / currentHeight];
					prefilterUniforms.uThreshold.value = [...threshold];
					prefilterUniforms.uClamp.value = gammaToLinear(bloom.clamp);
					drawTo(output, output.width, output.height, prefilterMesh);
				} else {
					downUniforms.uMainTexture.value = currentTexture;
					downUniforms.uMainTexel.value = [1 / currentWidth, 1 / currentHeight];
					drawTo(output, output.width, output.height, downMesh);
				}
				currentTexture = output.texture;
				currentWidth = output.width;
				currentHeight = output.height;
			}
			for (let index = layout.iterations - 2; index >= 0; index -= 1) {
				const high = bloomDown[index];
				const output = targetAt(bloomUp, index);
				ensureSize(output, high.width, high.height);
				upUniforms.uMainTexture.value = high.texture;
				upUniforms.uBloomTexture.value = currentTexture;
				upUniforms.uMainTexel.value = [1 / high.width, 1 / high.height];
				upUniforms.uSampleScale.value = layout.sampleScale;
				drawTo(output, output.width, output.height, upMesh);
				currentTexture = output.texture;
				currentWidth = output.width;
				currentHeight = output.height;
			}
			ensureSize(compositeTarget, width, height);
			finalUniforms.uMainTexture.value = sceneTarget.texture;
			finalUniforms.uBloomTexture.value = currentTexture;
			finalUniforms.uBloomTexel.value = [1 / currentWidth, 1 / currentHeight];
			finalUniforms.uSampleScale.value = layout.sampleScale;
			finalUniforms.uIntensity.value = computeFinalBloomIntensity(bloom.intensity);
			finalUniforms.uBloomColor.value = [
				gammaToLinear(bloom.color.r),
				gammaToLinear(bloom.color.g),
				gammaToLinear(bloom.color.b)
			];
			drawTo(compositeTarget, width, height, finalMesh);
			copyToCanvas(compositeTarget.texture, width, height);
		};
		const dispose = () => {
			geometry.remove();
			[
				copyProgram,
				prefilterProgram,
				downProgram,
				upProgram,
				finalProgram
			].forEach((program) => program.remove());
			[
				compositeTarget,
				...bloomDown,
				...bloomUp
			].forEach((target) => destroyRenderTarget(gl, target));
		};
		return {
			render,
			dispose
		};
	};
	//#endregion
	//#region packages/touch-effect/src/unity-runtime/texture-loader.ts
	var loadTextureImage = (url, onLoad, onError) => {
		const image = new Image();
		let active = true;
		image.onload = () => {
			if (active) onLoad(image);
		};
		image.onerror = () => {
			if (active) onError(url);
		};
		image.src = url;
		return { cancel: () => {
			active = false;
			image.onload = null;
			image.onerror = null;
		} };
	};
	//#endregion
	//#region packages/touch-effect/src/unity-runtime/trail-geometry.ts
	var buildUnityTrailMesh = (source, head, data) => {
		const ordered = [...source];
		const last = ordered[ordered.length - 1];
		if (!last || last.x !== head.x || last.y !== head.y) ordered.push(head);
		ordered.reverse();
		if (ordered.length < 2) return {
			position: /* @__PURE__ */ new Float32Array(),
			uv: /* @__PURE__ */ new Float32Array(),
			color: /* @__PURE__ */ new Float32Array(),
			index: /* @__PURE__ */ new Uint16Array()
		};
		const cumulative = [0];
		for (let index = 1; index < ordered.length; index += 1) cumulative.push(cumulative[index - 1] + Math.hypot(ordered[index].x - ordered[index - 1].x, ordered[index].y - ordered[index - 1].y));
		const total = Math.max(cumulative[cumulative.length - 1], 1e-6);
		const vertices = [];
		const indices = [];
		const sides = [];
		const colorAt = (along) => {
			const color = evaluateUnityGradient(data.colorGradient, along);
			return [
				color.r,
				color.g,
				color.b,
				color.a
			];
		};
		const add = (x, y, u, v, color) => {
			vertices.push({
				x,
				y,
				u,
				v,
				color
			});
			return vertices.length - 1;
		};
		for (let index = 0; index < ordered.length; index += 1) {
			const previous = ordered[Math.max(0, index - 1)];
			const next = ordered[Math.min(ordered.length - 1, index + 1)];
			let dx = next.x - previous.x;
			let dy = next.y - previous.y;
			const length = Math.hypot(dx, dy) || 1;
			dx /= length;
			dy /= length;
			const along = cumulative[index] / total;
			const halfWidth = data.widthMultiplier * Math.max(0, evaluateUnityCurve(data.widthCurve, along)) * .5;
			const nx = -dy * halfWidth;
			const ny = dx * halfWidth;
			const color = colorAt(along);
			sides.push([add(ordered[index].x + nx, ordered[index].y + ny, along, 0, color), add(ordered[index].x - nx, ordered[index].y - ny, along, 1, color)]);
		}
		for (let index = 0; index < sides.length - 1; index += 1) {
			const [a, b] = sides[index];
			const [c, d] = sides[index + 1];
			indices.push(a, b, c, c, b, d);
		}
		for (let index = 1; index < ordered.length - 1 && data.numCornerVertices > 0; index += 1) {
			const prev = ordered[index - 1];
			const point = ordered[index];
			const next = ordered[index + 1];
			const ax = point.x - prev.x;
			const ay = point.y - prev.y;
			const bx = next.x - point.x;
			const by = next.y - point.y;
			const turn = ax * by - ay * bx;
			if (Math.abs(turn) < 1e-8) continue;
			const along = cumulative[index] / total;
			const halfWidth = data.widthMultiplier * Math.max(0, evaluateUnityCurve(data.widthCurve, along)) * .5;
			const angleA = Math.atan2(ay, ax) + (turn > 0 ? Math.PI / 2 : -Math.PI / 2);
			let angleB = Math.atan2(by, bx) + (turn > 0 ? Math.PI / 2 : -Math.PI / 2);
			if (turn > 0 && angleB < angleA) angleB += Math.PI * 2;
			if (turn < 0 && angleB > angleA) angleB -= Math.PI * 2;
			const color = colorAt(along);
			const center = add(point.x, point.y, along, .5, color);
			let previousArc = add(point.x + Math.cos(angleA) * halfWidth, point.y + Math.sin(angleA) * halfWidth, along, turn > 0 ? 0 : 1, color);
			for (let step = 1; step <= data.numCornerVertices + 1; step += 1) {
				const angle = angleA + (angleB - angleA) * step / (data.numCornerVertices + 1);
				const arc = add(point.x + Math.cos(angle) * halfWidth, point.y + Math.sin(angle) * halfWidth, along, turn > 0 ? 0 : 1, color);
				indices.push(center, previousArc, arc);
				previousArc = arc;
			}
		}
		if (data.numCapVertices > 0) for (const endpoint of [0, ordered.length - 1]) {
			const adjacent = endpoint === 0 ? ordered[1] : ordered[ordered.length - 2];
			const point = ordered[endpoint];
			let direction = Math.atan2(point.y - adjacent.y, point.x - adjacent.x);
			if (endpoint === ordered.length - 1) direction += Math.PI;
			const along = cumulative[endpoint] / total;
			const halfWidth = data.widthMultiplier * Math.max(0, evaluateUnityCurve(data.widthCurve, along)) * .5;
			const color = colorAt(along);
			const center = add(point.x, point.y, along, .5, color);
			let previousArc = add(point.x + Math.cos(direction - Math.PI / 2) * halfWidth, point.y + Math.sin(direction - Math.PI / 2) * halfWidth, along, 0, color);
			for (let step = 1; step <= data.numCapVertices + 1; step += 1) {
				const angle = direction - Math.PI / 2 + Math.PI * step / (data.numCapVertices + 1);
				const arc = add(point.x + Math.cos(angle) * halfWidth, point.y + Math.sin(angle) * halfWidth, along, 1, color);
				indices.push(center, previousArc, arc);
				previousArc = arc;
			}
		}
		const position = new Float32Array(vertices.length * 2);
		const uv = new Float32Array(vertices.length * 2);
		const color = new Float32Array(vertices.length * 4);
		vertices.forEach((vertex, index) => {
			position.set([vertex.x, vertex.y], index * 2);
			uv.set([vertex.u, vertex.v], index * 2);
			color.set(vertex.color, index * 4);
		});
		return {
			position,
			uv,
			color,
			index: new (vertices.length > 65535 ? Uint32Array : Uint16Array)(indices)
		};
	};
	//#endregion
	//#region packages/touch-effect/src/unity-runtime/shaders/trail.frag
	var trail_default = `precision highp float;

uniform sampler2D uTexture;
uniform vec4 uMaterialColor;
uniform float uShaderMode;
uniform float uMultiply;
uniform float uRgbRgba;
uniform float uIgnoreMainTextureRgb;
uniform vec3 uLayerTint;
uniform float uLayerIntensity;
uniform float uLayerOpacity;

varying vec2 vUv;
varying vec4 vColor;

vec3 applyTint(vec3 source, vec3 tint) {
  float tintMax = max(max(tint.r, tint.g), tint.b);
  float tintMin = min(min(tint.r, tint.g), tint.b);
  float saturation = tintMax > 0.0 ? (tintMax - tintMin) / tintMax : 0.0;
  float brightness = max(max(source.r, source.g), source.b);
  return mix(source * tintMax, brightness * tint, saturation);
}

vec4 applyAppearance(vec3 rgb, float alpha) {
  return vec4(applyTint(rgb, uLayerTint) * uLayerIntensity * uLayerOpacity, alpha * uLayerOpacity);
}

void main() {
  vec4 textureColor = texture2D(uTexture, vUv);
  if (uShaderMode == 1.0) {
    float channel = uRgbRgba != 0.0 ? textureColor.a : textureColor.r;
    vec3 textureRgb = uIgnoreMainTextureRgb != 0.0 ? vec3(1.0) : textureColor.rgb;
    vec3 rgb = textureRgb * vColor.rgb * (uMaterialColor.rgb * uMultiply * channel);
    float alpha = clamp(channel * vColor.a * uMaterialColor.a * uMultiply, 0.0, 1.0);
    gl_FragColor = applyAppearance(rgb, alpha);
    return;
  }
  if (uShaderMode == 2.0) {
    float alpha = textureColor.a * vColor.a;
    gl_FragColor = applyAppearance(textureColor.rgb * uMaterialColor.rgb * vColor.rgb, alpha);
    return;
  }
  vec3 color = textureColor.rgb * vColor.rgb * uMaterialColor.rgb;
  color *= vColor.a * textureColor.a;
  float alpha = clamp(textureColor.a * vColor.a * uMaterialColor.a, 0.0, 1.0);
  gl_FragColor = applyAppearance(color, alpha);
}`;
	//#endregion
	//#region packages/touch-effect/src/unity-runtime/shaders/trail-unity.vert
	var trail_unity_default = `precision highp float;

attribute vec2 position;
attribute vec2 uv;
attribute vec4 fxColor;
uniform vec2 uViewport;
varying vec2 vUv;
varying vec4 vColor;

void main() {
  float aspect = max(uViewport.x / max(uViewport.y, 1.0), 0.0001);
  gl_Position = vec4(position.x / (aspect * 0.5), position.y / 0.5, 0.0, 1.0);
  vUv = uv;
  vColor = fxColor;
}`;
	//#endregion
	//#region packages/touch-effect/src/unity-runtime/trail-renderer.ts
	var nextPowerOfTwo = (value) => {
		let result = 4;
		while (result < value) result *= 2;
		return result;
	};
	var parseTextureId = (material, property) => material.textureIds.find((entry) => entry.startsWith(`${property}=`))?.slice(property.length + 1);
	var firstTextureId = (material) => material.textureIds[0]?.split("=")[1];
	var createTrailRenderer = (renderer, config, textureById, dimensions) => {
		const gl = renderer.gl;
		const runtimes = /* @__PURE__ */ new Map();
		const uniforms = {
			uViewport: { value: [1, 1] },
			uTexture: { value: textureById.get(parseTextureId(config.scene.trail.material, "_Texture") ?? "") ?? null },
			uMaterialColor: { value: [
				1,
				1,
				1,
				1
			] },
			uShaderMode: { value: 0 },
			uMultiply: { value: 1 },
			uRgbRgba: { value: 0 },
			uIgnoreMainTextureRgb: { value: 0 },
			uLayerTint: { value: [
				1,
				1,
				1
			] },
			uLayerIntensity: { value: 1 },
			uLayerOpacity: { value: 1 }
		};
		const program = new Program(gl, {
			vertex: trail_unity_default,
			fragment: trail_default,
			uniforms,
			transparent: true,
			depthTest: true,
			depthWrite: false,
			depthFunc: gl.LEQUAL,
			cullFace: gl.BACK
		});
		program.setBlendFunc(gl.ONE, gl.ONE);
		const destroyRuntime = (runtime) => runtime.geometry.remove();
		const createRuntime = (vertexCapacity, indexCapacity) => {
			const geometry = new Geometry(gl, {
				position: {
					size: 2,
					data: new Float32Array(vertexCapacity * 2),
					usage: gl.DYNAMIC_DRAW
				},
				uv: {
					size: 2,
					data: new Float32Array(vertexCapacity * 2),
					usage: gl.DYNAMIC_DRAW
				},
				fxColor: {
					size: 4,
					data: new Float32Array(vertexCapacity * 4),
					usage: gl.DYNAMIC_DRAW
				},
				index: {
					data: new Uint32Array(indexCapacity),
					usage: gl.DYNAMIC_DRAW
				}
			});
			const mesh = new Mesh(gl, {
				geometry,
				program
			});
			mesh.frustumCulled = false;
			return {
				geometry,
				mesh,
				vertexCapacity,
				indexCapacity
			};
		};
		const render = (gesture) => {
			if (!config.scene.trail.emitting || gesture.trail.length < 1) return;
			const source = buildUnityTrailMesh(gesture.trail, gesture.trailHead, config.scene.trail);
			if (!source.index.length) return;
			const vertexCount = source.position.length / 2;
			let runtime = runtimes.get(gesture.id);
			if (!runtime || runtime.vertexCapacity < vertexCount || runtime.indexCapacity < source.index.length) {
				if (runtime) destroyRuntime(runtime);
				runtime = createRuntime(nextPowerOfTwo(vertexCount), nextPowerOfTwo(source.index.length));
				runtimes.set(gesture.id, runtime);
			}
			if (config.scene.activeColorSpace === "Linear") for (let index = 0; index < source.color.length; index += 4) {
				source.color[index] = gammaToLinear(source.color[index]);
				source.color[index + 1] = gammaToLinear(source.color[index + 1]);
				source.color[index + 2] = gammaToLinear(source.color[index + 2]);
			}
			const positionData = runtime.geometry.attributes.position.data;
			const uvData = runtime.geometry.attributes.uv.data;
			const colorData = runtime.geometry.attributes.fxColor.data;
			const indexData = runtime.geometry.attributes.index.data;
			positionData.fill(0);
			positionData.set(source.position);
			uvData.fill(0);
			uvData.set(source.uv);
			colorData.fill(0);
			colorData.set(source.color);
			indexData.fill(0);
			indexData.set(source.index);
			runtime.geometry.attributes.position.needsUpdate = true;
			runtime.geometry.attributes.uv.needsUpdate = true;
			runtime.geometry.attributes.fxColor.needsUpdate = true;
			runtime.geometry.attributes.index.needsUpdate = true;
			renderer.bindVertexArray(null);
			renderer.currentGeometry = null;
			runtime.geometry.updateAttribute(runtime.geometry.attributes.index);
			runtime.geometry.setDrawRange(0, source.index.length);
			uniforms.uViewport.value = [dimensions.cssWidth, dimensions.cssHeight];
			const material = config.scene.trail.material;
			uniforms.uTexture.value = textureById.get(parseTextureId(material, "_Texture") ?? firstTextureId(material) ?? "") ?? null;
			uniforms.uMaterialColor.value = [
				material.color.r,
				material.color.g,
				material.color.b,
				material.color.a
			];
			uniforms.uShaderMode.value = material.shader.endsWith("/AlphaBlendAdd") ? 1 : material.shader.endsWith("/TriangleDissolve") ? 2 : 0;
			uniforms.uMultiply.value = material.multiply;
			uniforms.uRgbRgba.value = material.rgbRgba;
			uniforms.uIgnoreMainTextureRgb.value = material.ignoreMainTextureRgb;
			const appearance = config.layerAppearance[config.scene.trail.id] ?? {
				tint: {
					r: 1,
					g: 1,
					b: 1
				},
				intensity: 1,
				opacity: 1
			};
			const tint = appearance.tint;
			uniforms.uLayerTint.value = config.scene.activeColorSpace === "Linear" ? [
				gammaToLinear(tint.r),
				gammaToLinear(tint.g),
				gammaToLinear(tint.b)
			] : [
				tint.r,
				tint.g,
				tint.b
			];
			uniforms.uLayerIntensity.value = appearance.intensity;
			uniforms.uLayerOpacity.value = appearance.opacity;
			if (uniforms.uShaderMode.value === 1) program.setBlendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
			else if (uniforms.uShaderMode.value === 2) program.setBlendFunc(gl.SRC_ALPHA, gl.ONE);
			else program.setBlendFunc(gl.ONE, gl.ONE);
			program.depthTest = material.zTest !== 8;
			program.depthWrite = material.zWrite !== 0;
			program.depthFunc = material.zTest === 4 ? gl.LEQUAL : gl.ALWAYS;
			program.cullFace = material.cull === 0 ? false : material.cull === 1 ? gl.FRONT : gl.BACK;
			runtime.mesh.draw();
		};
		const sweep = (aliveIds) => runtimes.forEach((runtime, id) => {
			if (aliveIds.has(id)) return;
			destroyRuntime(runtime);
			runtimes.delete(id);
		});
		const dispose = () => {
			runtimes.forEach(destroyRuntime);
			runtimes.clear();
			program.remove();
		};
		return {
			render,
			sweep,
			dispose
		};
	};
	//#endregion
	//#region packages/touch-effect/src/unity-runtime/renderer.ts
	var managedTargetStyles = /* @__PURE__ */ new WeakMap();
	var acquireTargetStyle = (target) => {
		const existing = managedTargetStyles.get(target);
		if (existing) {
			existing.references += 1;
			return;
		}
		const state = {
			references: 1,
			position: target.style.position,
			mixBlendMode: target.style.mixBlendMode,
			restorePosition: getComputedStyle(target).position === "static"
		};
		managedTargetStyles.set(target, state);
		if (state.restorePosition) target.style.position = "relative";
		target.style.mixBlendMode = "screen";
	};
	var releaseTargetStyle = (target) => {
		const state = managedTargetStyles.get(target);
		if (!state) return;
		state.references -= 1;
		if (state.references > 0) return;
		if (state.restorePosition) target.style.position = state.position;
		target.style.mixBlendMode = state.mixBlendMode;
		managedTargetStyles.delete(target);
	};
	var setViewport = (renderer, x, y, width, height) => {
		renderer.gl.viewport(x, y, width, height);
		Object.assign(renderer.state.viewport, {
			x,
			y,
			width,
			height
		});
	};
	var clear = (gl, color = [
		0,
		0,
		0,
		0
	], depth = false) => {
		gl.clearColor(...color);
		let bits = gl.COLOR_BUFFER_BIT;
		if (depth) {
			gl.clearDepth(1);
			bits |= gl.DEPTH_BUFFER_BIT;
		}
		gl.clear(bits);
	};
	var createRebuiltTouchFx = (options) => {
		const { target, listenTarget = target, config: initialConfig, autoBindPointer = true, random = Math.random, canvas: suppliedCanvas, store: suppliedStore, manageTargetStyle = true, warnedTextureUrls: suppliedWarnings } = options;
		const config = initialConfig;
		const store = suppliedStore ?? createFxStore();
		const renderer = new Renderer({
			alpha: true,
			antialias: config.scene.camera.allowMsaa,
			dpr: Math.min(window.devicePixelRatio || 1, config.performance.pixelRatioCap),
			premultipliedAlpha: true,
			...suppliedCanvas ? { canvas: suppliedCanvas } : {}
		});
		const gl = renderer.gl;
		const canvas = suppliedCanvas ?? gl.canvas;
		const isWebgl2 = typeof WebGL2RenderingContext !== "undefined" && gl instanceof WebGL2RenderingContext;
		const floatExtension = isWebgl2 ? gl.getExtension("EXT_color_buffer_float") : null;
		const hdrSceneSupported = Boolean(isWebgl2 && floatExtension && config.scene.camera.allowHdr);
		const dimensions = {
			cssWidth: 1,
			cssHeight: 1,
			dpr: renderer.dpr
		};
		const sceneClearColor = [
			0,
			0,
			0,
			0
		];
		let currentTime = performance.now() * .001;
		let disposed = false;
		let contextLost = false;
		let contextLostAt = 0;
		let replacement = null;
		let observer = null;
		let windowResizeFallback = false;
		const imageLoads = [];
		const warnedTextureUrls = suppliedWarnings ?? /* @__PURE__ */ new Set();
		if (manageTargetStyle) acquireTargetStyle(target);
		Object.assign(canvas.style, {
			position: "absolute",
			inset: "0",
			width: "100%",
			height: "100%",
			display: "block",
			pointerEvents: "none",
			mixBlendMode: "normal",
			zIndex: "0"
		});
		canvas.className = "touch-effect-canvas";
		if (canvas.parentElement !== target) target.appendChild(canvas);
		const createTexture = (url, repeat) => {
			const srgbExtension = isWebgl2 ? null : gl.getExtension("EXT_sRGB");
			const texture = new Texture(gl, {
				format: gl.RGBA,
				internalFormat: isWebgl2 ? gl.SRGB8_ALPHA8 : srgbExtension?.SRGB_ALPHA_EXT ?? gl.RGBA,
				generateMipmaps: false,
				minFilter: gl.LINEAR,
				magFilter: gl.LINEAR,
				wrapS: repeat ? gl.REPEAT : gl.CLAMP_TO_EDGE,
				wrapT: repeat ? gl.REPEAT : gl.CLAMP_TO_EDGE,
				premultiplyAlpha: false
			});
			imageLoads.push(loadTextureImage(url, (image) => {
				if (disposed || contextLost) return;
				texture.image = image;
				wake();
			}, (failedUrl) => {
				if (disposed || contextLost || warnedTextureUrls.has(failedUrl)) return;
				warnedTextureUrls.add(failedUrl);
				console.warn(`[blue-archive-touch-effect] Failed to load texture: ${failedUrl}`);
			}));
			return texture;
		};
		const textureById = /* @__PURE__ */ new Map([
			["2a8df25b3282f244c978282fb93a3dee", createTexture(FX_TEX_Triangle_02_1_default, false)],
			["5530e324b4f43c34bb3cd5a4a1785e5b", createTexture(FX_TEX_Circle_01_default, true)],
			["3fafa7cf99bfd8147aa9780956442584", createTexture(FX_TEX_Grad_Ring3_default, false)],
			["158243d61dc7a314ca57e3dcbf5663c9", createTexture(FX_TEX_Trail_03_default, true)]
		]);
		const sceneOptions = {
			width: 1,
			height: 1,
			depth: true,
			stencil: false,
			wrapS: gl.CLAMP_TO_EDGE,
			wrapT: gl.CLAMP_TO_EDGE,
			minFilter: gl.LINEAR,
			magFilter: gl.LINEAR,
			format: gl.RGBA,
			type: hdrSceneSupported ? gl.HALF_FLOAT : gl.UNSIGNED_BYTE
		};
		if (hdrSceneSupported) sceneOptions.internalFormat = gl.RGBA16F;
		else if (isWebgl2) sceneOptions.internalFormat = gl.SRGB8_ALPHA8;
		const sceneTarget = new RenderTarget(gl, sceneOptions);
		const postProcess = createPostProcessPipeline(renderer, config, sceneOptions);
		const particleRenderer = createParticleRenderer(renderer, config, textureById, dimensions, () => currentTime);
		const trailRenderer = createTrailRenderer(renderer, config, textureById, dimensions);
		const ensureTarget = (renderTarget, width, height) => {
			width = Math.max(1, Math.floor(width));
			height = Math.max(1, Math.floor(height));
			if (renderTarget.width !== width || renderTarget.height !== height) renderTarget.setSize(width, height);
		};
		const renderScene = () => {
			const order = [
				"MeshTri",
				"ring",
				"Trail",
				"Ring (3)",
				"Ring (4)"
			].map((name, hierarchyIndex) => ({
				name,
				hierarchyIndex,
				renderQueue: name === "Trail" ? config.scene.trail.material.renderQueue : config.scene.particles.find((system) => system.name === name)?.renderer.material?.renderQueue ?? 0
			})).sort((left, right) => left.renderQueue - right.renderQueue || left.hierarchyIndex - right.hierarchyIndex);
			for (const entry of order) if (entry.name === "Trail") store.gestures.forEach(trailRenderer.render);
			else store.gestures.forEach((gesture) => {
				const system = gesture.particleSystems.find((candidate) => candidate.data.name === entry.name);
				if (system) particleRenderer.render(gesture, system);
			});
		};
		const drawFrame = () => {
			updateFxStore(store, config, currentTime, random);
			const aliveIds = new Set(store.gestures.map((gesture) => gesture.id));
			trailRenderer.sweep(aliveIds);
			const deviceWidth = Math.max(1, Math.round(dimensions.cssWidth * dimensions.dpr));
			const deviceHeight = Math.max(1, Math.round(dimensions.cssHeight * dimensions.dpr));
			ensureTarget(sceneTarget, deviceWidth, deviceHeight);
			renderer.bindFramebuffer(sceneTarget);
			setViewport(renderer, 0, 0, deviceWidth, deviceHeight);
			clear(gl, sceneClearColor, true);
			renderScene();
			postProcess.render(sceneTarget, deviceWidth, deviceHeight);
			return hasVisibleFx(store);
		};
		const renderLoop = createDemandRenderLoop({
			getMaxFps: () => config.performance.maxFps,
			draw: (time) => {
				if (disposed) return false;
				currentTime = time * .001;
				return drawFrame();
			}
		});
		const wake = () => renderLoop.wake();
		const resize = () => {
			if (replacement) {
				replacement.resize();
				return;
			}
			if (disposed) return;
			const rect = target.getBoundingClientRect();
			dimensions.cssWidth = Math.max(1, rect.width);
			dimensions.cssHeight = Math.max(1, rect.height);
			dimensions.dpr = Math.min(window.devicePixelRatio || 1, config.performance.pixelRatioCap);
			renderer.dpr = dimensions.dpr;
			renderer.setSize(dimensions.cssWidth, dimensions.cssHeight);
			wake();
		};
		const now = () => performance.now() * .001;
		const runtimeTime = (timeSeconds) => timeSeconds ?? now();
		const triggerClickAtLocal = (x, y, timeSeconds) => {
			if (replacement) {
				replacement.triggerClickAtLocal(x, y, timeSeconds);
				return;
			}
			if (disposed || contextLost) return;
			currentTime = runtimeTime(timeSeconds);
			const world = localToWorld(x, y, dimensions.cssWidth, dimensions.cssHeight);
			beginFxGesture(store, config, currentTime, null, world.x, world.y, random);
			wake();
		};
		const beginGestureAtLocal = (pointerId, x, y, timeSeconds) => {
			if (replacement) {
				replacement.beginGestureAtLocal(pointerId, x, y, timeSeconds);
				return;
			}
			if (disposed || contextLost) return;
			if (findAppendingGesture(store, pointerId)) endFxGesture(store, pointerId);
			currentTime = runtimeTime(timeSeconds);
			const world = localToWorld(x, y, dimensions.cssWidth, dimensions.cssHeight);
			beginFxGesture(store, config, currentTime, pointerId, world.x, world.y, random);
			wake();
		};
		const appendGestureAtLocal = (pointerId, x, y, timeSeconds) => {
			if (replacement) return replacement.appendGestureAtLocal(pointerId, x, y, timeSeconds);
			if (disposed || contextLost) return false;
			currentTime = runtimeTime(timeSeconds);
			const world = localToWorld(x, y, dimensions.cssWidth, dimensions.cssHeight);
			const appended = appendFxGesture(store, config, currentTime, pointerId, world.x, world.y, random);
			if (appended) wake();
			return appended;
		};
		const beginGestureAtClient = (pointerId, clientX, clientY, timeSeconds) => {
			if (disposed || contextLost) return;
			const rect = target.getBoundingClientRect();
			if (clientX < rect.left || clientX > rect.right || clientY < rect.top || clientY > rect.bottom) return;
			const world = clientToWorld(clientX, clientY, rect);
			currentTime = runtimeTime(timeSeconds);
			beginFxGesture(store, config, currentTime, pointerId, world.x, world.y, random);
			wake();
		};
		const appendGestureAtClient = (pointerId, clientX, clientY, timeSeconds) => {
			if (disposed || contextLost) return false;
			const rect = target.getBoundingClientRect();
			if (clientX < rect.left || clientX > rect.right || clientY < rect.top || clientY > rect.bottom) return false;
			const world = clientToWorld(clientX, clientY, rect);
			currentTime = runtimeTime(timeSeconds);
			const appended = appendFxGesture(store, config, currentTime, pointerId, world.x, world.y, random);
			if (appended) wake();
			return appended;
		};
		let input = null;
		const endGesture = (pointerId) => {
			if (replacement) {
				replacement.endGesture(pointerId);
				return;
			}
			if (disposed) return;
			endFxGesture(store, pointerId);
			input?.release(pointerId);
			wake();
		};
		const endAllGestures = () => {
			if (replacement) {
				replacement.endAllGestures();
				return;
			}
			if (disposed) return;
			endAllFxGestures(store);
			input?.releaseAll();
			wake();
		};
		if (autoBindPointer) input = createPointerInputController({
			target,
			listenTarget,
			getPointerCapture: () => config.input.pointerCapture,
			now,
			begin: (pointerId, clientX, clientY, time) => {
				beginGestureAtClient(pointerId, clientX, clientY, time);
				return Boolean(findAppendingGesture(store, pointerId));
			},
			move: appendGestureAtClient,
			end: (pointerId) => {
				endFxGesture(store, pointerId);
				wake();
			},
			endAll: () => {
				endAllFxGestures(store);
				wake();
			}
		});
		if (typeof ResizeObserver !== "undefined") {
			observer = new ResizeObserver(resize);
			observer.observe(target);
		} else {
			windowResizeFallback = true;
			window.addEventListener("resize", resize);
		}
		const stopHostBindings = () => {
			input?.dispose();
			input = null;
			observer?.disconnect();
			observer = null;
			if (windowResizeFallback) {
				window.removeEventListener("resize", resize);
				windowResizeFallback = false;
			}
		};
		const contextLostHandler = (event) => {
			if (disposed || contextLost) return;
			event.preventDefault();
			contextLost = true;
			contextLostAt = now();
			endAllFxGestures(store);
			input?.releaseAll();
			input?.setEnabled(false);
			renderLoop.suspend();
		};
		const contextRestoredHandler = () => {
			if (disposed || !contextLost) return;
			const pausedFor = Math.max(0, now() - contextLostAt);
			shiftFxStoreTime(store, pausedFor);
			imageLoads.forEach((load) => load.cancel());
			renderLoop.dispose();
			stopHostBindings();
			canvas.removeEventListener("webglcontextlost", contextLostHandler);
			canvas.removeEventListener("webglcontextrestored", contextRestoredHandler);
			contextLost = false;
			replacement = createRebuiltTouchFx({
				target,
				listenTarget,
				config,
				autoBindPointer,
				random,
				canvas,
				store,
				manageTargetStyle: false,
				warnedTextureUrls
			});
		};
		canvas.addEventListener("webglcontextlost", contextLostHandler);
		canvas.addEventListener("webglcontextrestored", contextRestoredHandler);
		const updateConfig = () => {
			if (replacement) {
				replacement.updateConfig();
				return;
			}
			if (disposed || contextLost) return;
			const previousDpr = dimensions.dpr;
			store.gestures.forEach((gesture) => gesture.particleSystems.forEach((system) => {
				const updated = config.scene.particles.find((candidate) => candidate.id === system.data.id);
				if (updated) system.data = updated;
				if (system.particles.length > system.data.main.maxParticles) system.particles.length = system.data.main.maxParticles;
			}));
			if (Math.min(window.devicePixelRatio || 1, config.performance.pixelRatioCap) !== previousDpr) resize();
			else wake();
		};
		const dispose = () => {
			if (disposed) return;
			disposed = true;
			if (replacement) {
				replacement.dispose();
				replacement = null;
				if (manageTargetStyle) releaseTargetStyle(target);
				return;
			}
			renderLoop.dispose();
			imageLoads.forEach((load) => load.cancel());
			stopHostBindings();
			canvas.removeEventListener("webglcontextlost", contextLostHandler);
			canvas.removeEventListener("webglcontextrestored", contextRestoredHandler);
			endAllFxGestures(store);
			if (!contextLost) {
				particleRenderer.dispose();
				trailRenderer.dispose();
				textureById.forEach((texture) => destroyTexture(gl, texture));
				destroyRenderTarget(gl, sceneTarget);
				postProcess.dispose();
			}
			if (canvas.parentElement === target) target.removeChild(canvas);
			if (manageTargetStyle) releaseTargetStyle(target);
		};
		resize();
		return {
			canvas,
			triggerClickAtLocal,
			beginGestureAtLocal,
			appendGestureAtLocal,
			endGesture,
			endAllGestures,
			updateConfig,
			resize,
			dispose
		};
	};
	//#endregion
	//#region packages/touch-effect/src/runtime/points.ts
	var resolveTouchPoint = (point, rect) => {
		if (!Number.isFinite(point.x) || !Number.isFinite(point.y) || point.space !== "client" && point.space !== "local") return null;
		const local = point.space === "client" ? {
			x: point.x - rect.left,
			y: point.y - rect.top
		} : {
			x: point.x,
			y: point.y
		};
		if (rect.width <= 0 || rect.height <= 0 || local.x < 0 || local.x > rect.width || local.y < 0 || local.y > rect.height) return null;
		return local;
	};
	//#endregion
	//#region packages/touch-effect/src/runtime/index.ts
	var createTouchEffect = ({ target, listenTarget = target, autoBindPointer = true, config: initialConfig }) => {
		const config = createTouchEffectConfig(initialConfig);
		const runtimeConfig = toRebuiltTouchFxConfig(config);
		const runtime = createRebuiltTouchFx({
			target,
			listenTarget,
			autoBindPointer,
			config: runtimeConfig
		});
		let disposed = false;
		const resolvePoint = (point) => resolveTouchPoint(point, target.getBoundingClientRect());
		const trigger = (point) => {
			if (disposed) return false;
			const local = resolvePoint(point);
			if (!local) return false;
			runtime.triggerClickAtLocal(local.x, local.y);
			return true;
		};
		const begin = (pointerId, point) => {
			if (disposed || !Number.isFinite(pointerId)) return false;
			const local = resolvePoint(point);
			if (!local) return false;
			runtime.beginGestureAtLocal(pointerId, local.x, local.y);
			return true;
		};
		const move = (pointerId, point) => {
			if (disposed || !Number.isFinite(pointerId)) return false;
			const local = resolvePoint(point);
			if (!local) return false;
			return runtime.appendGestureAtLocal(pointerId, local.x, local.y);
		};
		const end = (pointerId) => {
			if (!disposed) runtime.endGesture(pointerId);
		};
		const endAll = () => {
			if (!disposed) runtime.endAllGestures();
		};
		const updateConfig = (patch) => {
			if (disposed) return;
			mergeTouchEffectConfig(config, patch);
			applyTouchEffectConfig(runtimeConfig, config);
			runtime.updateConfig();
		};
		const resize = () => {
			if (!disposed) runtime.resize();
		};
		const dispose = () => {
			if (disposed) return;
			disposed = true;
			runtime.dispose();
		};
		return {
			canvas: runtime.canvas,
			trigger,
			begin,
			move,
			end,
			endAll,
			updateConfig,
			resize,
			dispose
		};
	};
	//#endregion
	exports.createTouchEffect = createTouchEffect;
	return exports;
})({});
