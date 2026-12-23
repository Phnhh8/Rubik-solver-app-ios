(function() {
	// \0rolldown/runtime.js
	var __create = Object.create;
	var __defProp = Object.defineProperty;
	var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
	var __getOwnPropNames = Object.getOwnPropertyNames;
	var __getProtoOf = Object.getPrototypeOf;
	var __hasOwnProp = Object.prototype.hasOwnProperty;
	var __commonJSMin = (cb, mod) => () => (mod || (cb((mod = { exports: {} }).exports, mod, mod.exports), cb = null), mod.exports);
	var __copyProps = (to, from, except, desc) => {
		if (from && typeof from === "object" || typeof from === "function") {
			for (let key of __getOwnPropNames(from)) if (!__hasOwnProp.call(to, key) && key !== except) {
				desc = __getOwnPropDesc(from, key);
				__defProp(to, key, {
					get: desc && desc.get && !desc.configurable ? desc.get : () => from[key],
					enumerable: !desc || desc.enumerable
				});
			}
		}
		return to;
	};
	var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(isNodeMode || !mod || !mod.__esModule || !__hasOwnProp.call(mod, "default") ? __defProp(target, "default", {
		value: mod,
		enumerable: true
	}) : target, mod));
	// node_modules/cubejs/lib/cube.js
	var require_cube = /* @__PURE__ */ __commonJSMin(((exports, module, this$2) => {
		(function() {
			var B, BL, BR, Cube, D, DB, DBL, DF, DFR, DL, DLF, DR, DRB, F, FL, FR, L, R, U, UB, UBR, UF, UFL, UL, ULB, UR, URF, centerColor, centerFacelet, cornerColor, cornerFacelet, edgeColor, edgeFacelet;
			[U, R, F, D, L, B] = [
				0,
				1,
				2,
				3,
				4,
				5
			];
			[URF, UFL, ULB, UBR, DFR, DLF, DBL, DRB] = [
				0,
				1,
				2,
				3,
				4,
				5,
				6,
				7
			];
			[UR, UF, UL, UB, DR, DF, DL, DB, FR, FL, BL, BR] = [
				0,
				1,
				2,
				3,
				4,
				5,
				6,
				7,
				8,
				9,
				10,
				11
			];
			[centerFacelet, cornerFacelet, edgeFacelet] = (function() {
				var _B, _D, _F, _L, _R, _U = function(x) {
					return x - 1;
				};
				_R = function(x) {
					return _U(9) + x;
				};
				_F = function(x) {
					return _R(9) + x;
				};
				_D = function(x) {
					return _F(9) + x;
				};
				_L = function(x) {
					return _D(9) + x;
				};
				_B = function(x) {
					return _L(9) + x;
				};
				return [
					[
						4,
						13,
						22,
						31,
						40,
						49
					],
					[
						[
							_U(9),
							_R(1),
							_F(3)
						],
						[
							_U(7),
							_F(1),
							_L(3)
						],
						[
							_U(1),
							_L(1),
							_B(3)
						],
						[
							_U(3),
							_B(1),
							_R(3)
						],
						[
							_D(3),
							_F(9),
							_R(7)
						],
						[
							_D(1),
							_L(9),
							_F(7)
						],
						[
							_D(7),
							_B(9),
							_L(7)
						],
						[
							_D(9),
							_R(9),
							_B(7)
						]
					],
					[
						[_U(6), _R(2)],
						[_U(8), _F(2)],
						[_U(4), _L(2)],
						[_U(2), _B(2)],
						[_D(6), _R(8)],
						[_D(2), _F(8)],
						[_D(4), _L(8)],
						[_D(8), _B(8)],
						[_F(6), _R(4)],
						[_F(4), _L(6)],
						[_B(6), _L(4)],
						[_B(4), _R(6)]
					]
				];
			})();
			centerColor = [
				"U",
				"R",
				"F",
				"D",
				"L",
				"B"
			];
			cornerColor = [
				[
					"U",
					"R",
					"F"
				],
				[
					"U",
					"F",
					"L"
				],
				[
					"U",
					"L",
					"B"
				],
				[
					"U",
					"B",
					"R"
				],
				[
					"D",
					"F",
					"R"
				],
				[
					"D",
					"L",
					"F"
				],
				[
					"D",
					"B",
					"L"
				],
				[
					"D",
					"R",
					"B"
				]
			];
			edgeColor = [
				["U", "R"],
				["U", "F"],
				["U", "L"],
				["U", "B"],
				["D", "R"],
				["D", "F"],
				["D", "L"],
				["D", "B"],
				["F", "R"],
				["F", "L"],
				["B", "L"],
				["B", "R"]
			];
			Cube = (function() {
				var faceNames, faceNums, parseAlg;
				class Cube {
					constructor(other) {
						if (other != null) this.init(other);
						else this.identity();
						this.newCenter = (function() {
							var k, results = [];
							for (k = 0; k <= 5; ++k) results.push(0);
							return results;
						})();
						this.newCp = (function() {
							var k, results = [];
							for (k = 0; k <= 7; ++k) results.push(0);
							return results;
						})();
						this.newEp = (function() {
							var k, results = [];
							for (k = 0; k <= 11; ++k) results.push(0);
							return results;
						})();
						this.newCo = (function() {
							var k, results = [];
							for (k = 0; k <= 7; ++k) results.push(0);
							return results;
						})();
						this.newEo = (function() {
							var k, results = [];
							for (k = 0; k <= 11; ++k) results.push(0);
							return results;
						})();
					}
					init(state) {
						this.center = state.center.slice(0);
						this.co = state.co.slice(0);
						this.ep = state.ep.slice(0);
						this.cp = state.cp.slice(0);
						return this.eo = state.eo.slice(0);
					}
					identity() {
						this.center = [
							0,
							1,
							2,
							3,
							4,
							5
						];
						this.cp = [
							0,
							1,
							2,
							3,
							4,
							5,
							6,
							7
						];
						this.co = (function() {
							var k, results = [];
							for (k = 0; k <= 7; ++k) results.push(0);
							return results;
						})();
						this.ep = [
							0,
							1,
							2,
							3,
							4,
							5,
							6,
							7,
							8,
							9,
							10,
							11
						];
						return this.eo = (function() {
							var k, results = [];
							for (k = 0; k <= 11; ++k) results.push(0);
							return results;
						})();
					}
					toJSON() {
						return {
							center: this.center,
							cp: this.cp,
							co: this.co,
							ep: this.ep,
							eo: this.eo
						};
					}
					asString() {
						var corner, edge, i, k, l, m, n, o, ori, p, result = [];
						for (i = k = 0; k <= 5; i = ++k) result[9 * i + 4] = centerColor[this.center[i]];
						for (i = l = 0; l <= 7; i = ++l) {
							corner = this.cp[i];
							ori = this.co[i];
							for (n = m = 0; m <= 2; n = ++m) result[cornerFacelet[i][(n + ori) % 3]] = cornerColor[corner][n];
						}
						for (i = o = 0; o <= 11; i = ++o) {
							edge = this.ep[i];
							ori = this.eo[i];
							for (n = p = 0; p <= 1; n = ++p) result[edgeFacelet[i][(n + ori) % 2]] = edgeColor[edge][n];
						}
						return result.join("");
					}
					static fromString(str) {
						var col1, col2, cube = new Cube(), i = k = 0, j, k, l, m, o, ori, p, q, r, ref;
						for (; k <= 5; i = ++k) for (j = l = 0; l <= 5; j = ++l) if (str[9 * i + 4] === centerColor[j]) cube.center[i] = j;
						for (i = m = 0; m <= 7; i = ++m) {
							for (ori = o = 0; o <= 2; ori = ++o) if ((ref = str[cornerFacelet[i][ori]]) === "U" || ref === "D") break;
							col1 = str[cornerFacelet[i][(ori + 1) % 3]];
							col2 = str[cornerFacelet[i][(ori + 2) % 3]];
							for (j = p = 0; p <= 7; j = ++p) if (col1 === cornerColor[j][1] && col2 === cornerColor[j][2]) {
								cube.cp[i] = j;
								cube.co[i] = ori % 3;
							}
						}
						for (i = q = 0; q <= 11; i = ++q) for (j = r = 0; r <= 11; j = ++r) {
							if (str[edgeFacelet[i][0]] === edgeColor[j][0] && str[edgeFacelet[i][1]] === edgeColor[j][1]) {
								cube.ep[i] = j;
								cube.eo[i] = 0;
								break;
							}
							if (str[edgeFacelet[i][0]] === edgeColor[j][1] && str[edgeFacelet[i][1]] === edgeColor[j][0]) {
								cube.ep[i] = j;
								cube.eo[i] = 1;
								break;
							}
						}
						return cube;
					}
					clone() {
						return new Cube(this.toJSON());
					}
					static random() {
						return new Cube().randomize();
					}
					isSolved() {
						var c, cent, clone = this.clone(), e, k, l, m;
						clone.move(clone.upright());
						for (cent = k = 0; k <= 5; cent = ++k) if (clone.center[cent] !== cent) return false;
						for (c = l = 0; l <= 7; c = ++l) {
							if (clone.cp[c] !== c) return false;
							if (clone.co[c] !== 0) return false;
						}
						for (e = m = 0; m <= 11; e = ++m) {
							if (clone.ep[e] !== e) return false;
							if (clone.eo[e] !== 0) return false;
						}
						return true;
					}
					centerMultiply(other) {
						var from, k, to = k = 0;
						for (; k <= 5; to = ++k) {
							from = other.center[to];
							this.newCenter[to] = this.center[from];
						}
						[this.center, this.newCenter] = [this.newCenter, this.center];
						return this;
					}
					cornerMultiply(other) {
						var from, k, to = k = 0;
						for (; k <= 7; to = ++k) {
							from = other.cp[to];
							this.newCp[to] = this.cp[from];
							this.newCo[to] = (this.co[from] + other.co[to]) % 3;
						}
						[this.cp, this.newCp] = [this.newCp, this.cp];
						[this.co, this.newCo] = [this.newCo, this.co];
						return this;
					}
					edgeMultiply(other) {
						var from, k, to = k = 0;
						for (; k <= 11; to = ++k) {
							from = other.ep[to];
							this.newEp[to] = this.ep[from];
							this.newEo[to] = (this.eo[from] + other.eo[to]) % 2;
						}
						[this.ep, this.newEp] = [this.newEp, this.ep];
						[this.eo, this.newEo] = [this.newEo, this.eo];
						return this;
					}
					multiply(other) {
						this.centerMultiply(other);
						this.cornerMultiply(other);
						this.edgeMultiply(other);
						return this;
					}
					move(arg) {
						var face, k, l, len, move, power, ref = parseAlg(arg), ref1;
						for (k = 0, len = ref.length; k < len; k++) {
							move = ref[k];
							face = move / 3 | 0;
							power = move % 3;
							for (l = 0, ref1 = power; 0 <= ref1 ? l <= ref1 : l >= ref1; 0 <= ref1 ? ++l : --l) this.multiply(Cube.moves[face]);
						}
						return this;
					}
					upright() {
						var clone = this.clone(), i, j, k, l, result = [];
						for (i = k = 0; k <= 5; i = ++k) if (clone.center[i] === F) break;
						switch (i) {
							case D:
								result.push("x");
								break;
							case U:
								result.push("x'");
								break;
							case B:
								result.push("x2");
								break;
							case R:
								result.push("y");
								break;
							case L: result.push("y'");
						}
						if (result.length) clone.move(result[0]);
						for (j = l = 0; l <= 5; j = ++l) if (clone.center[j] === U) break;
						switch (j) {
							case L:
								result.push("z");
								break;
							case R:
								result.push("z'");
								break;
							case D: result.push("z2");
						}
						return result.join(" ");
					}
					static inverse(arg) {
						var face, k, len, move, power, result = (function() {
							var k, len, ref = parseAlg(arg), results = [];
							for (k = 0, len = ref.length; k < len; k++) {
								move = ref[k];
								face = move / 3 | 0;
								power = move % 3;
								results.push(face * 3 + -(power - 1) + 1);
							}
							return results;
						})(), str;
						result.reverse();
						if (typeof arg === "string") {
							str = "";
							for (k = 0, len = result.length; k < len; k++) {
								move = result[k];
								face = move / 3 | 0;
								power = move % 3;
								str += faceNames[face];
								if (power === 1) str += "2";
								else if (power === 2) str += "'";
								str += " ";
							}
							return str.substring(0, str.length - 1);
						} else if (arg.length != null) return result;
						else return result[0];
					}
				}
				Cube.prototype.randomize = (function() {
					var arePermutationsValid, generateValidRandomOrientation, generateValidRandomPermutation, getNumSwaps, isOrientationValid, randint = function(min, max) {
						return min + Math.floor(Math.random() * (max - min + 1));
					}, randomizeOrientation, result, shuffle = function(array) {
						var currentIndex = array.length, randomIndex;
						while (currentIndex !== 0) {
							randomIndex = randint(0, currentIndex - 1);
							currentIndex -= 1;
							array[currentIndex];
							[array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];
						}
					};
					getNumSwaps = function(arr) {
						var cur, cycleLength, i, k, numSwaps = 0, ref, seen = (function() {
							var k, ref, results = [];
							for (k = 0, ref = arr.length - 1; 0 <= ref ? k <= ref : k >= ref; 0 <= ref ? ++k : --k) results.push(false);
							return results;
						})();
						while (true) {
							cur = -1;
							for (i = k = 0, ref = arr.length - 1; 0 <= ref ? k <= ref : k >= ref; i = 0 <= ref ? ++k : --k) if (!seen[i]) {
								cur = i;
								break;
							}
							if (cur === -1) break;
							cycleLength = 0;
							while (!seen[cur]) {
								seen[cur] = true;
								cycleLength++;
								cur = arr[cur];
							}
							numSwaps += cycleLength + 1;
						}
						return numSwaps;
					};
					arePermutationsValid = function(cp, ep) {
						return (getNumSwaps(ep) + getNumSwaps(cp)) % 2 === 0;
					};
					generateValidRandomPermutation = function(cp, ep) {
						shuffle(ep);
						shuffle(cp);
						while (!arePermutationsValid(cp, ep)) {
							shuffle(ep);
							shuffle(cp);
						}
					};
					randomizeOrientation = function(arr, numOrientations) {
						var i, k, ori = 0, ref;
						for (i = k = 0, ref = arr.length - 1; 0 <= ref ? k <= ref : k >= ref; i = 0 <= ref ? ++k : --k) ori += arr[i] = randint(0, numOrientations - 1);
					};
					isOrientationValid = function(arr, numOrientations) {
						return arr.reduce(function(a, b) {
							return a + b;
						}) % numOrientations === 0;
					};
					generateValidRandomOrientation = function(co, eo) {
						randomizeOrientation(co, 3);
						while (!isOrientationValid(co, 3)) randomizeOrientation(co, 3);
						randomizeOrientation(eo, 2);
						while (!isOrientationValid(eo, 2)) randomizeOrientation(eo, 2);
					};
					result = function() {
						generateValidRandomPermutation(this.cp, this.ep);
						generateValidRandomOrientation(this.co, this.eo);
						return this;
					};
					return result;
				})();
				Cube.moves = [
					{
						center: [
							0,
							1,
							2,
							3,
							4,
							5
						],
						cp: [
							UBR,
							URF,
							UFL,
							ULB,
							DFR,
							DLF,
							DBL,
							DRB
						],
						co: [
							0,
							0,
							0,
							0,
							0,
							0,
							0,
							0
						],
						ep: [
							UB,
							UR,
							UF,
							UL,
							DR,
							DF,
							DL,
							DB,
							FR,
							FL,
							BL,
							BR
						],
						eo: [
							0,
							0,
							0,
							0,
							0,
							0,
							0,
							0,
							0,
							0,
							0,
							0
						]
					},
					{
						center: [
							0,
							1,
							2,
							3,
							4,
							5
						],
						cp: [
							DFR,
							UFL,
							ULB,
							URF,
							DRB,
							DLF,
							DBL,
							UBR
						],
						co: [
							2,
							0,
							0,
							1,
							1,
							0,
							0,
							2
						],
						ep: [
							FR,
							UF,
							UL,
							UB,
							BR,
							DF,
							DL,
							DB,
							DR,
							FL,
							BL,
							UR
						],
						eo: [
							0,
							0,
							0,
							0,
							0,
							0,
							0,
							0,
							0,
							0,
							0,
							0
						]
					},
					{
						center: [
							0,
							1,
							2,
							3,
							4,
							5
						],
						cp: [
							UFL,
							DLF,
							ULB,
							UBR,
							URF,
							DFR,
							DBL,
							DRB
						],
						co: [
							1,
							2,
							0,
							0,
							2,
							1,
							0,
							0
						],
						ep: [
							UR,
							FL,
							UL,
							UB,
							DR,
							FR,
							DL,
							DB,
							UF,
							DF,
							BL,
							BR
						],
						eo: [
							0,
							1,
							0,
							0,
							0,
							1,
							0,
							0,
							1,
							1,
							0,
							0
						]
					},
					{
						center: [
							0,
							1,
							2,
							3,
							4,
							5
						],
						cp: [
							URF,
							UFL,
							ULB,
							UBR,
							DLF,
							DBL,
							DRB,
							DFR
						],
						co: [
							0,
							0,
							0,
							0,
							0,
							0,
							0,
							0
						],
						ep: [
							UR,
							UF,
							UL,
							UB,
							DF,
							DL,
							DB,
							DR,
							FR,
							FL,
							BL,
							BR
						],
						eo: [
							0,
							0,
							0,
							0,
							0,
							0,
							0,
							0,
							0,
							0,
							0,
							0
						]
					},
					{
						center: [
							0,
							1,
							2,
							3,
							4,
							5
						],
						cp: [
							URF,
							ULB,
							DBL,
							UBR,
							DFR,
							UFL,
							DLF,
							DRB
						],
						co: [
							0,
							1,
							2,
							0,
							0,
							2,
							1,
							0
						],
						ep: [
							UR,
							UF,
							BL,
							UB,
							DR,
							DF,
							FL,
							DB,
							FR,
							UL,
							DL,
							BR
						],
						eo: [
							0,
							0,
							0,
							0,
							0,
							0,
							0,
							0,
							0,
							0,
							0,
							0
						]
					},
					{
						center: [
							0,
							1,
							2,
							3,
							4,
							5
						],
						cp: [
							URF,
							UFL,
							UBR,
							DRB,
							DFR,
							DLF,
							ULB,
							DBL
						],
						co: [
							0,
							0,
							1,
							2,
							0,
							0,
							2,
							1
						],
						ep: [
							UR,
							UF,
							UL,
							BR,
							DR,
							DF,
							DL,
							BL,
							FR,
							FL,
							UB,
							DB
						],
						eo: [
							0,
							0,
							0,
							1,
							0,
							0,
							0,
							1,
							0,
							0,
							1,
							1
						]
					},
					{
						center: [
							U,
							F,
							L,
							D,
							B,
							R
						],
						cp: [
							URF,
							UFL,
							ULB,
							UBR,
							DFR,
							DLF,
							DBL,
							DRB
						],
						co: [
							0,
							0,
							0,
							0,
							0,
							0,
							0,
							0
						],
						ep: [
							UR,
							UF,
							UL,
							UB,
							DR,
							DF,
							DL,
							DB,
							FL,
							BL,
							BR,
							FR
						],
						eo: [
							0,
							0,
							0,
							0,
							0,
							0,
							0,
							0,
							1,
							1,
							1,
							1
						]
					},
					{
						center: [
							B,
							R,
							U,
							F,
							L,
							D
						],
						cp: [
							URF,
							UFL,
							ULB,
							UBR,
							DFR,
							DLF,
							DBL,
							DRB
						],
						co: [
							0,
							0,
							0,
							0,
							0,
							0,
							0,
							0
						],
						ep: [
							UR,
							UB,
							UL,
							DB,
							DR,
							UF,
							DL,
							DF,
							FR,
							FL,
							BL,
							BR
						],
						eo: [
							0,
							1,
							0,
							1,
							0,
							1,
							0,
							1,
							0,
							0,
							0,
							0
						]
					},
					{
						center: [
							L,
							U,
							F,
							R,
							D,
							B
						],
						cp: [
							URF,
							UFL,
							ULB,
							UBR,
							DFR,
							DLF,
							DBL,
							DRB
						],
						co: [
							0,
							0,
							0,
							0,
							0,
							0,
							0,
							0
						],
						ep: [
							UL,
							UF,
							DL,
							UB,
							UR,
							DF,
							DR,
							DB,
							FR,
							FL,
							BL,
							BR
						],
						eo: [
							1,
							0,
							1,
							0,
							1,
							0,
							1,
							0,
							0,
							0,
							0,
							0
						]
					}
				];
				faceNums = {
					U: 0,
					R: 1,
					F: 2,
					D: 3,
					L: 4,
					B: 5,
					E: 6,
					M: 7,
					S: 8,
					x: 9,
					y: 10,
					z: 11,
					u: 12,
					r: 13,
					f: 14,
					d: 15,
					l: 16,
					b: 17
				};
				faceNames = {
					0: "U",
					1: "R",
					2: "F",
					3: "D",
					4: "L",
					5: "B",
					6: "E",
					7: "M",
					8: "S",
					9: "x",
					10: "y",
					11: "z",
					12: "u",
					13: "r",
					14: "f",
					15: "d",
					16: "l",
					17: "b"
				};
				parseAlg = function(arg) {
					var k, len, move, part, power, ref, results;
					if (typeof arg === "string") {
						ref = arg.split(/\s+/);
						results = [];
						for (k = 0, len = ref.length; k < len; k++) {
							part = ref[k];
							if (part.length === 0) continue;
							if (part.length > 2) throw new Error(`Invalid move: ${part}`);
							move = faceNums[part[0]];
							if (move === void 0) throw new Error(`Invalid move: ${part}`);
							if (part.length === 1) power = 0;
							else if (part[1] === "2") power = 1;
							else if (part[1] === "'") power = 2;
							else throw new Error(`Invalid move: ${part}`);
							results.push(move * 3 + power);
						}
						return results;
					} else if (arg.length != null) return arg;
					else return [arg];
				};
				Cube.moves.push(new Cube().move("R M' L'").toJSON());
				Cube.moves.push(new Cube().move("U E' D'").toJSON());
				Cube.moves.push(new Cube().move("F S B'").toJSON());
				Cube.moves.push(new Cube().move("U E'").toJSON());
				Cube.moves.push(new Cube().move("R M'").toJSON());
				Cube.moves.push(new Cube().move("F S").toJSON());
				Cube.moves.push(new Cube().move("D E").toJSON());
				Cube.moves.push(new Cube().move("L M").toJSON());
				Cube.moves.push(new Cube().move("B S'").toJSON());
				return Cube;
			}).call(this);
			if (typeof module !== "undefined" && module !== null) module.exports = Cube;
			else this.Cube = Cube;
		}).call(this$2);
	}));
	// node_modules/cubejs/lib/solve.js
	var require_solve = /* @__PURE__ */ __commonJSMin(((exports, module, this$1) => {
		(function() {
			var B, BL, BR, Cnk, Cube, D, DB, DBL, DF, DFR, DL, DLF, DR, DRB, F, FL, FR, Include, L, N_FLIP, N_FRtoBR, N_PARITY, N_SLICE1, N_SLICE2, N_TWIST, N_UBtoDF, N_URFtoDLF, N_URtoDF, N_URtoUL, R, U, UB, UBR, UF, UFL, UL, ULB, UR, URF, allMoves1, allMoves2, computeMoveTable, computePruningTable, faceNames, faceNums, factorial, key, max, mergeURtoDF, moveTableParams, nextMoves1, nextMoves2, permutationIndex, pruning, pruningTableParams, rotateLeft, rotateRight, value, indexOf = [].indexOf;
			Cube = this.Cube || require_cube();
			[U, R, F, D, L, B] = [
				0,
				1,
				2,
				3,
				4,
				5
			];
			[URF, UFL, ULB, UBR, DFR, DLF, DBL, DRB] = [
				0,
				1,
				2,
				3,
				4,
				5,
				6,
				7
			];
			[UR, UF, UL, UB, DR, DF, DL, DB, FR, FL, BL, BR] = [
				0,
				1,
				2,
				3,
				4,
				5,
				6,
				7,
				8,
				9,
				10,
				11
			];
			Cnk = function(n, k) {
				var i, j, s;
				if (n < k) return 0;
				if (k > n / 2) k = n - k;
				s = 1;
				i = n;
				j = 1;
				while (i !== n - k) {
					s *= i;
					s /= j;
					i--;
					j++;
				}
				return s;
			};
			factorial = function(n) {
				var f = 1, i = m = 2, m, ref = n;
				for (; 2 <= ref ? m <= ref : m >= ref; i = 2 <= ref ? ++m : --m) f *= i;
				return f;
			};
			max = function(a, b) {
				if (a > b) return a;
				else return b;
			};
			rotateLeft = function(array, l, r) {
				var i, m, ref, ref1, tmp = array[l];
				for (i = m = ref = l, ref1 = r - 1; ref <= ref1 ? m <= ref1 : m >= ref1; i = ref <= ref1 ? ++m : --m) array[i] = array[i + 1];
				return array[r] = tmp;
			};
			rotateRight = function(array, l, r) {
				var i, m, ref, ref1, tmp = array[r];
				for (i = m = ref = r, ref1 = l + 1; ref <= ref1 ? m <= ref1 : m >= ref1; i = ref <= ref1 ? ++m : --m) array[i] = array[i - 1];
				return array[l] = tmp;
			};
			permutationIndex = function(context, start, end, fromEnd = false) {
				var i, maxAll, maxB, maxOur = end - start, our, permName;
				maxB = factorial(maxOur + 1);
				if (context === "corners") {
					maxAll = 7;
					permName = "cp";
				} else {
					maxAll = 11;
					permName = "ep";
				}
				our = (function() {
					var m, ref, results = [];
					for (i = m = 0, ref = maxOur; 0 <= ref ? m <= ref : m >= ref; i = 0 <= ref ? ++m : --m) results.push(0);
					return results;
				})();
				return function(index) {
					var a, b, c, j, k, m, o, p, perm, q, ref, ref1, ref10, ref2, ref3, ref4, ref5, ref6, ref7, ref8, ref9, t, u, w, x, y, z;
					if (index != null) {
						for (i = m = 0, ref = maxOur; 0 <= ref ? m <= ref : m >= ref; i = 0 <= ref ? ++m : --m) our[i] = i + start;
						b = index % maxB;
						a = index / maxB | 0;
						perm = this[permName];
						for (i = o = 0, ref1 = maxAll; 0 <= ref1 ? o <= ref1 : o >= ref1; i = 0 <= ref1 ? ++o : --o) perm[i] = -1;
						for (j = p = 1, ref2 = maxOur; 1 <= ref2 ? p <= ref2 : p >= ref2; j = 1 <= ref2 ? ++p : --p) {
							k = b % (j + 1);
							b = b / (j + 1) | 0;
							while (k > 0) {
								rotateRight(our, 0, j);
								k--;
							}
						}
						x = maxOur;
						if (fromEnd) for (j = q = 0, ref3 = maxAll; 0 <= ref3 ? q <= ref3 : q >= ref3; j = 0 <= ref3 ? ++q : --q) {
							c = Cnk(maxAll - j, x + 1);
							if (a - c >= 0) {
								perm[j] = our[maxOur - x];
								a -= c;
								x--;
							}
						}
						else for (j = t = ref4 = maxAll; ref4 <= 0 ? t <= 0 : t >= 0; j = ref4 <= 0 ? ++t : --t) {
							c = Cnk(j, x + 1);
							if (a - c >= 0) {
								perm[j] = our[x];
								a -= c;
								x--;
							}
						}
						return this;
					} else {
						perm = this[permName];
						for (i = u = 0, ref5 = maxOur; 0 <= ref5 ? u <= ref5 : u >= ref5; i = 0 <= ref5 ? ++u : --u) our[i] = -1;
						a = b = x = 0;
						if (fromEnd) {
							for (j = w = ref6 = maxAll; ref6 <= 0 ? w <= 0 : w >= 0; j = ref6 <= 0 ? ++w : --w) if (start <= (ref7 = perm[j]) && ref7 <= end) {
								a += Cnk(maxAll - j, x + 1);
								our[maxOur - x] = perm[j];
								x++;
							}
						} else for (j = y = 0, ref8 = maxAll; 0 <= ref8 ? y <= ref8 : y >= ref8; j = 0 <= ref8 ? ++y : --y) if (start <= (ref9 = perm[j]) && ref9 <= end) {
							a += Cnk(j, x + 1);
							our[x] = perm[j];
							x++;
						}
						for (j = z = ref10 = maxOur; ref10 <= 0 ? z <= 0 : z >= 0; j = ref10 <= 0 ? ++z : --z) {
							k = 0;
							while (our[j] !== start + j) {
								rotateLeft(our, 0, j);
								k++;
							}
							b = (j + 1) * b + k;
						}
						return a * maxB + b;
					}
				};
			};
			Include = {
				twist: function(twist) {
					var i, m, o, ori, parity, v;
					if (twist != null) {
						parity = 0;
						for (i = m = 6; m >= 0; i = --m) {
							ori = twist % 3;
							twist = twist / 3 | 0;
							this.co[i] = ori;
							parity += ori;
						}
						this.co[7] = (3 - parity % 3) % 3;
						return this;
					} else {
						v = 0;
						for (i = o = 0; o <= 6; i = ++o) v = 3 * v + this.co[i];
						return v;
					}
				},
				flip: function(flip) {
					var i, m, o, ori, parity, v;
					if (flip != null) {
						parity = 0;
						for (i = m = 10; m >= 0; i = --m) {
							ori = flip % 2;
							flip = flip / 2 | 0;
							this.eo[i] = ori;
							parity += ori;
						}
						this.eo[11] = (2 - parity % 2) % 2;
						return this;
					} else {
						v = 0;
						for (i = o = 0; o <= 10; i = ++o) v = 2 * v + this.eo[i];
						return v;
					}
				},
				cornerParity: function() {
					var i, j, m, o, ref, ref1, ref2, ref3, s = 0;
					for (i = m = ref = DRB, ref1 = URF + 1; ref <= ref1 ? m <= ref1 : m >= ref1; i = ref <= ref1 ? ++m : --m) for (j = o = ref2 = i - 1, ref3 = URF; ref2 <= ref3 ? o <= ref3 : o >= ref3; j = ref2 <= ref3 ? ++o : --o) if (this.cp[j] > this.cp[i]) s++;
					return s % 2;
				},
				edgeParity: function() {
					var i, j, m, o, ref, ref1, ref2, ref3, s = 0;
					for (i = m = ref = BR, ref1 = UR + 1; ref <= ref1 ? m <= ref1 : m >= ref1; i = ref <= ref1 ? ++m : --m) for (j = o = ref2 = i - 1, ref3 = UR; ref2 <= ref3 ? o <= ref3 : o >= ref3; j = ref2 <= ref3 ? ++o : --o) if (this.ep[j] > this.ep[i]) s++;
					return s % 2;
				},
				URFtoDLF: permutationIndex("corners", URF, DLF),
				URtoUL: permutationIndex("edges", UR, UL),
				UBtoDF: permutationIndex("edges", UB, DF),
				URtoDF: permutationIndex("edges", UR, DF),
				FRtoBR: permutationIndex("edges", FR, BR, true)
			};
			for (key in Include) {
				value = Include[key];
				Cube.prototype[key] = value;
			}
			computeMoveTable = function(context, coord, size) {
				var apply = context === "corners" ? "cornerMultiply" : "edgeMultiply", cube = new Cube(), i, inner, j, m, move, o, p, ref, results = [];
				for (i = m = 0, ref = size - 1; 0 <= ref ? m <= ref : m >= ref; i = 0 <= ref ? ++m : --m) {
					cube[coord](i);
					inner = [];
					for (j = o = 0; o <= 5; j = ++o) {
						move = Cube.moves[j];
						for (p = 0; p <= 2; ++p) {
							cube[apply](move);
							inner.push(cube[coord]());
						}
						cube[apply](move);
					}
					results.push(inner);
				}
				return results;
			};
			mergeURtoDF = (function() {
				var a = new Cube(), b = new Cube();
				return function(URtoUL, UBtoDF) {
					var i, m;
					a.URtoUL(URtoUL);
					b.UBtoDF(UBtoDF);
					for (i = m = 0; m <= 7; i = ++m) if (a.ep[i] !== -1) {
						if (b.ep[i] !== -1) return -1;
						else b.ep[i] = a.ep[i];
					}
					return b.URtoDF();
				};
			})();
			N_TWIST = 2187;
			N_FLIP = 2048;
			N_PARITY = 2;
			N_FRtoBR = 11880;
			N_SLICE1 = 495;
			N_SLICE2 = 24;
			N_URFtoDLF = 20160;
			N_URtoDF = 20160;
			N_URtoUL = 1320;
			N_UBtoDF = 1320;
			Cube.moveTables = {
				parity: [[
					1,
					0,
					1,
					1,
					0,
					1,
					1,
					0,
					1,
					1,
					0,
					1,
					1,
					0,
					1,
					1,
					0,
					1
				], [
					0,
					1,
					0,
					0,
					1,
					0,
					0,
					1,
					0,
					0,
					1,
					0,
					0,
					1,
					0,
					0,
					1,
					0
				]],
				twist: null,
				flip: null,
				FRtoBR: null,
				URFtoDLF: null,
				URtoDF: null,
				URtoUL: null,
				UBtoDF: null,
				mergeURtoDF: null
			};
			moveTableParams = {
				twist: ["corners", N_TWIST],
				flip: ["edges", N_FLIP],
				FRtoBR: ["edges", N_FRtoBR],
				URFtoDLF: ["corners", N_URFtoDLF],
				URtoDF: ["edges", N_URtoDF],
				URtoUL: ["edges", N_URtoUL],
				UBtoDF: ["edges", N_UBtoDF],
				mergeURtoDF: []
			};
			Cube.computeMoveTables = function(...tables) {
				var len, m, name, scope, size, tableName;
				if (tables.length === 0) tables = (function() {
					var results = [];
					for (name in moveTableParams) results.push(name);
					return results;
				})();
				for (m = 0, len = tables.length; m < len; m++) {
					tableName = tables[m];
					if (this.moveTables[tableName] !== null) continue;
					if (tableName === "mergeURtoDF") this.moveTables.mergeURtoDF = (function() {
						var UBtoDF, URtoUL, o, results = [];
						for (URtoUL = o = 0; o <= 335; URtoUL = ++o) results.push((function() {
							var p, results1 = [];
							for (UBtoDF = p = 0; p <= 335; UBtoDF = ++p) results1.push(mergeURtoDF(URtoUL, UBtoDF));
							return results1;
						})());
						return results;
					})();
					else {
						[scope, size] = moveTableParams[tableName];
						this.moveTables[tableName] = computeMoveTable(scope, tableName, size);
					}
				}
				return this;
			};
			allMoves1 = [
				0,
				1,
				2,
				3,
				4,
				5,
				6,
				7,
				8,
				9,
				10,
				11,
				12,
				13,
				14,
				15,
				16,
				17
			];
			nextMoves1 = (function() {
				var face, lastFace, m, next, o, p, power, results = [];
				for (lastFace = m = 0; m <= 5; lastFace = ++m) {
					next = [];
					for (face = o = 0; o <= 5; face = ++o) if (face !== lastFace && face !== lastFace - 3) for (power = p = 0; p <= 2; power = ++p) next.push(face * 3 + power);
					results.push(next);
				}
				return results;
			})();
			allMoves2 = [
				0,
				1,
				2,
				4,
				7,
				9,
				10,
				11,
				13,
				16
			];
			nextMoves2 = (function() {
				var face, lastFace, len, m, next, o, p, power, powers, results = [];
				for (lastFace = m = 0; m <= 5; lastFace = ++m) {
					next = [];
					for (face = o = 0; o <= 5; face = ++o) {
						if (!(face !== lastFace && face !== lastFace - 3)) continue;
						powers = face === 0 || face === 3 ? [
							0,
							1,
							2
						] : [1];
						for (p = 0, len = powers.length; p < len; p++) {
							power = powers[p];
							next.push(face * 3 + power);
						}
					}
					results.push(next);
				}
				return results;
			})();
			pruning = function(table, index, value) {
				var pos = index % 8, shift, slot = index >> 3;
				shift = pos << 2;
				if (value != null) {
					table[slot] &= ~(15 << shift);
					table[slot] |= value << shift;
					return value;
				} else return (table[slot] & 15 << shift) >>> shift;
			};
			computePruningTable = function(phase, size, currentCoords, nextIndex) {
				var current, depth, done, index, len, m, move, moves, next, o, ref, table = (function() {
					var m, ref, results = [];
					for (m = 0, ref = Math.ceil(size / 8) - 1; 0 <= ref ? m <= ref : m >= ref; 0 <= ref ? ++m : --m) results.push(0xffffffff);
					return results;
				})();
				if (phase === 1) moves = allMoves1;
				else moves = allMoves2;
				depth = 0;
				pruning(table, 0, depth);
				done = 1;
				while (done !== size) {
					for (index = m = 0, ref = size - 1; 0 <= ref ? m <= ref : m >= ref; index = 0 <= ref ? ++m : --m) {
						if (!(pruning(table, index) === depth)) continue;
						current = currentCoords(index);
						for (o = 0, len = moves.length; o < len; o++) {
							move = moves[o];
							next = nextIndex(current, move);
							if (pruning(table, next) === 15) {
								pruning(table, next, depth + 1);
								done++;
							}
						}
					}
					depth++;
				}
				return table;
			};
			Cube.pruningTables = {
				sliceTwist: null,
				sliceFlip: null,
				sliceURFtoDLFParity: null,
				sliceURtoDFParity: null
			};
			pruningTableParams = {
				sliceTwist: [
					1,
					N_SLICE1 * N_TWIST,
					function(index) {
						return [index % N_SLICE1, index / N_SLICE1 | 0];
					},
					function(current, move) {
						var newSlice, newTwist, slice, twist;
						[slice, twist] = current;
						newSlice = Cube.moveTables.FRtoBR[slice * 24][move] / 24 | 0;
						newTwist = Cube.moveTables.twist[twist][move];
						return newTwist * N_SLICE1 + newSlice;
					}
				],
				sliceFlip: [
					1,
					N_SLICE1 * N_FLIP,
					function(index) {
						return [index % N_SLICE1, index / N_SLICE1 | 0];
					},
					function(current, move) {
						var flip, newFlip, newSlice, slice;
						[slice, flip] = current;
						newSlice = Cube.moveTables.FRtoBR[slice * 24][move] / 24 | 0;
						newFlip = Cube.moveTables.flip[flip][move];
						return newFlip * N_SLICE1 + newSlice;
					}
				],
				sliceURFtoDLFParity: [
					2,
					N_SLICE2 * N_URFtoDLF * N_PARITY,
					function(index) {
						return [
							index % 2,
							(index / 2 | 0) % N_SLICE2,
							(index / 2 | 0) / N_SLICE2 | 0
						];
					},
					function(current, move) {
						var URFtoDLF, newParity, newSlice, newURFtoDLF, parity, slice;
						[parity, slice, URFtoDLF] = current;
						newParity = Cube.moveTables.parity[parity][move];
						newSlice = Cube.moveTables.FRtoBR[slice][move];
						newURFtoDLF = Cube.moveTables.URFtoDLF[URFtoDLF][move];
						return (newURFtoDLF * N_SLICE2 + newSlice) * 2 + newParity;
					}
				],
				sliceURtoDFParity: [
					2,
					N_SLICE2 * N_URtoDF * N_PARITY,
					function(index) {
						return [
							index % 2,
							(index / 2 | 0) % N_SLICE2,
							(index / 2 | 0) / N_SLICE2 | 0
						];
					},
					function(current, move) {
						var URtoDF, newParity, newSlice, newURtoDF, parity, slice;
						[parity, slice, URtoDF] = current;
						newParity = Cube.moveTables.parity[parity][move];
						newSlice = Cube.moveTables.FRtoBR[slice][move];
						newURtoDF = Cube.moveTables.URtoDF[URtoDF][move];
						return (newURtoDF * N_SLICE2 + newSlice) * 2 + newParity;
					}
				]
			};
			Cube.computePruningTables = function(...tables) {
				var len, m, name, params, tableName;
				if (tables.length === 0) tables = (function() {
					var results = [];
					for (name in pruningTableParams) results.push(name);
					return results;
				})();
				for (m = 0, len = tables.length; m < len; m++) {
					tableName = tables[m];
					if (this.pruningTables[tableName] !== null) continue;
					params = pruningTableParams[tableName];
					this.pruningTables[tableName] = computePruningTable(...params);
				}
				return this;
			};
			Cube.initSolver = function() {
				Cube.computeMoveTables();
				return Cube.computePruningTables();
			};
			Cube.prototype.solveUpright = function(maxDepth = 22) {
				var State, freeStates, moveNames = (function() {
					var face, faceName = [
						"U",
						"R",
						"F",
						"D",
						"L",
						"B"
					], m, o, power, powerName = [
						"",
						"2",
						"'"
					], result = [];
					for (face = m = 0; m <= 5; face = ++m) for (power = o = 0; o <= 2; power = ++o) result.push(faceName[face] + powerName[power]);
					return result;
				})(), phase1, phase1search, phase2, phase2search, solution, state;
				State = class State {
					constructor(cube) {
						this.parent = null;
						this.lastMove = null;
						this.depth = 0;
						if (cube) this.init(cube);
					}
					init(cube) {
						this.flip = cube.flip();
						this.twist = cube.twist();
						this.slice = cube.FRtoBR() / N_SLICE2 | 0;
						this.parity = cube.cornerParity();
						this.URFtoDLF = cube.URFtoDLF();
						this.FRtoBR = cube.FRtoBR();
						this.URtoUL = cube.URtoUL();
						this.UBtoDF = cube.UBtoDF();
						return this;
					}
					solution() {
						if (this.parent) return this.parent.solution() + moveNames[this.lastMove] + " ";
						else return "";
					}
					move(table, index, move) {
						return Cube.moveTables[table][index][move];
					}
					pruning(table, index) {
						return pruning(Cube.pruningTables[table], index);
					}
					moves1() {
						if (this.lastMove !== null) return nextMoves1[this.lastMove / 3 | 0];
						else return allMoves1;
					}
					minDist1() {
						var d1 = this.pruning("sliceFlip", N_SLICE1 * this.flip + this.slice), d2 = this.pruning("sliceTwist", N_SLICE1 * this.twist + this.slice);
						return max(d1, d2);
					}
					next1(move) {
						var next = freeStates.pop();
						next.parent = this;
						next.lastMove = move;
						next.depth = this.depth + 1;
						next.flip = this.move("flip", this.flip, move);
						next.twist = this.move("twist", this.twist, move);
						next.slice = this.move("FRtoBR", this.slice * 24, move) / 24 | 0;
						return next;
					}
					moves2() {
						if (this.lastMove !== null) return nextMoves2[this.lastMove / 3 | 0];
						else return allMoves2;
					}
					minDist2() {
						var d1, d2, index1 = (N_SLICE2 * this.URtoDF + this.FRtoBR) * N_PARITY + this.parity, index2;
						d1 = this.pruning("sliceURtoDFParity", index1);
						index2 = (N_SLICE2 * this.URFtoDLF + this.FRtoBR) * N_PARITY + this.parity;
						d2 = this.pruning("sliceURFtoDLFParity", index2);
						return max(d1, d2);
					}
					init2(top = true) {
						if (this.parent === null) return;
						this.parent.init2(false);
						this.URFtoDLF = this.move("URFtoDLF", this.parent.URFtoDLF, this.lastMove);
						this.FRtoBR = this.move("FRtoBR", this.parent.FRtoBR, this.lastMove);
						this.parity = this.move("parity", this.parent.parity, this.lastMove);
						this.URtoUL = this.move("URtoUL", this.parent.URtoUL, this.lastMove);
						this.UBtoDF = this.move("UBtoDF", this.parent.UBtoDF, this.lastMove);
						if (top) return this.URtoDF = this.move("mergeURtoDF", this.URtoUL, this.UBtoDF);
					}
					next2(move) {
						var next = freeStates.pop();
						next.parent = this;
						next.lastMove = move;
						next.depth = this.depth + 1;
						next.URFtoDLF = this.move("URFtoDLF", this.URFtoDLF, move);
						next.FRtoBR = this.move("FRtoBR", this.FRtoBR, move);
						next.parity = this.move("parity", this.parity, move);
						next.URtoDF = this.move("URtoDF", this.URtoDF, move);
						return next;
					}
				};
				solution = null;
				phase1search = function(state) {
					var depth = 0, m, ref, results = [];
					for (depth = m = 1, ref = maxDepth; 1 <= ref ? m <= ref : m >= ref; depth = 1 <= ref ? ++m : --m) {
						phase1(state, depth);
						if (solution !== null) break;
						results.push(depth++);
					}
					return results;
				};
				phase1 = function(state, depth) {
					var len, m, move, next, ref, ref1, results;
					if (depth === 0) {
						if (state.minDist1() === 0) {
							if (state.lastMove === null || (ref = state.lastMove, indexOf.call(allMoves2, ref) < 0)) return phase2search(state);
						}
					} else if (depth > 0) {
						if (state.minDist1() <= depth) {
							ref1 = state.moves1();
							results = [];
							for (m = 0, len = ref1.length; m < len; m++) {
								move = ref1[m];
								next = state.next1(move);
								phase1(next, depth - 1);
								freeStates.push(next);
								if (solution !== null) break;
								else results.push(void 0);
							}
							return results;
						}
					}
				};
				phase2search = function(state) {
					var depth, m, ref, results;
					state.init2();
					results = [];
					for (depth = m = 1, ref = maxDepth - state.depth; 1 <= ref ? m <= ref : m >= ref; depth = 1 <= ref ? ++m : --m) {
						phase2(state, depth);
						if (solution !== null) break;
						results.push(depth++);
					}
					return results;
				};
				phase2 = function(state, depth) {
					var len, m, move, next, ref, results;
					if (depth === 0) {
						if (state.minDist2() === 0) return solution = state.solution();
					} else if (depth > 0) {
						if (state.minDist2() <= depth) {
							ref = state.moves2();
							results = [];
							for (m = 0, len = ref.length; m < len; m++) {
								move = ref[m];
								next = state.next2(move);
								phase2(next, depth - 1);
								freeStates.push(next);
								if (solution !== null) break;
								else results.push(void 0);
							}
							return results;
						}
					}
				};
				freeStates = (function() {
					var m, ref, results = [];
					for (m = 0, ref = maxDepth + 1; 0 <= ref ? m <= ref : m >= ref; 0 <= ref ? ++m : --m) results.push(new State());
					return results;
				})();
				state = freeStates.pop().init(this);
				phase1search(state);
				freeStates.push(state);
				if (solution.length > 0) solution = solution.substring(0, solution.length - 1);
				return solution;
			};
			faceNums = {
				U: 0,
				R: 1,
				F: 2,
				D: 3,
				L: 4,
				B: 5
			};
			faceNames = {
				0: "U",
				1: "R",
				2: "F",
				3: "D",
				4: "L",
				5: "B"
			};
			Cube.prototype.solve = function(maxDepth = 22) {
				var clone = this.clone(), len, m, move, ref, rotation, solution, upright = clone.upright(), uprightSolution;
				clone.move(upright);
				rotation = new Cube().move(upright).center;
				uprightSolution = clone.solveUpright(maxDepth);
				solution = [];
				ref = uprightSolution.split(" ");
				for (m = 0, len = ref.length; m < len; m++) {
					move = ref[m];
					solution.push(faceNames[rotation[faceNums[move[0]]]]);
					if (move.length > 1) solution[solution.length - 1] += move[1];
				}
				return solution.join(" ");
			};
			Cube.scramble = function() {
				return Cube.inverse(Cube.random().solve());
			};
		}).call(this$1);
	}));
	// src/cube/cubeModel.ts
	var import_cubejs = /* @__PURE__ */ __toESM((/* @__PURE__ */ __commonJSMin(((exports, module) => {
		module.exports = require_cube();
		require_solve();
	})))(), 1);
	const FACE_ORDER = [
		"U",
		"R",
		"F",
		"D",
		"L",
		"B"
	];
	const COLOR_PALETTE = {
		U: {
			id: "U",
			nameVi: "White",
			faceNameVi: "Top (U)",
			hex: "#FFFFFF",
			textOnColor: "#0F172A",
			borderHex: "#CBD5E1"
		},
		R: {
			id: "R",
			nameVi: "Red",
			faceNameVi: "Right (R)",
			hex: "#DC2626",
			textOnColor: "#FFFFFF",
			borderHex: "#B91C1C"
		},
		F: {
			id: "F",
			nameVi: "Green",
			faceNameVi: "Front (F)",
			hex: "#16A34A",
			textOnColor: "#FFFFFF",
			borderHex: "#15803D"
		},
		D: {
			id: "D",
			nameVi: "Yellow",
			faceNameVi: "Bottom (D)",
			hex: "#FACC15",
			textOnColor: "#0F172A",
			borderHex: "#CA8A04"
		},
		L: {
			id: "L",
			nameVi: "Orange",
			faceNameVi: "Left (L)",
			hex: "#EA580C",
			textOnColor: "#FFFFFF",
			borderHex: "#C2410C"
		},
		B: {
			id: "B",
			nameVi: "Blue",
			faceNameVi: "Back (B)",
			hex: "#2563EB",
			textOnColor: "#FFFFFF",
			borderHex: "#1D4ED8"
		}
	};
	function createSolvedStickers() {
		const arr = [];
		for (const face of FACE_ORDER) for (let i = 0; i < 9; i++) arr.push(face);
		return arr;
	}
	function cycle4(arr, a, b, c, d) {
		const tmp = arr[d];
		arr[d] = arr[c];
		arr[c] = arr[b];
		arr[b] = arr[a];
		arr[a] = tmp;
	}
	function rotateFaceCW(arr, offset) {
		cycle4(arr, offset + 0, offset + 2, offset + 8, offset + 6);
		cycle4(arr, offset + 1, offset + 5, offset + 7, offset + 3);
	}
	/**
	* Exact 54-sticker permutations matching Kociemba / cubejs facelet order:
	* U: 0..8, R: 9..17, F: 18..26, D: 27..35, L: 36..44, B: 45..53
	*/
	function applyQuarterTurnCW(stickers, face) {
		const s = [...stickers];
		switch (face) {
			case "U":
				rotateFaceCW(s, 0);
				cycle4(s, 18, 36, 45, 9);
				cycle4(s, 19, 37, 46, 10);
				cycle4(s, 20, 38, 47, 11);
				break;
			case "R":
				rotateFaceCW(s, 9);
				cycle4(s, 8, 45, 35, 26);
				cycle4(s, 5, 48, 32, 23);
				cycle4(s, 2, 51, 29, 20);
				break;
			case "F":
				rotateFaceCW(s, 18);
				cycle4(s, 6, 9, 29, 44);
				cycle4(s, 7, 12, 28, 41);
				cycle4(s, 8, 15, 27, 38);
				break;
			case "D":
				rotateFaceCW(s, 27);
				cycle4(s, 24, 15, 51, 42);
				cycle4(s, 25, 16, 52, 43);
				cycle4(s, 26, 17, 53, 44);
				break;
			case "L":
				rotateFaceCW(s, 36);
				cycle4(s, 0, 18, 27, 53);
				cycle4(s, 3, 21, 30, 50);
				cycle4(s, 6, 24, 33, 47);
				break;
			case "B":
				rotateFaceCW(s, 45);
				cycle4(s, 2, 36, 33, 17);
				cycle4(s, 1, 39, 34, 14);
				cycle4(s, 0, 42, 35, 11);
		}
		return s;
	}
	function applyMove(stickers, move) {
		const face = move[0];
		const suffix = move.slice(1);
		if (suffix === "") return applyQuarterTurnCW(stickers, face);
		if (suffix === "2") return applyQuarterTurnCW(applyQuarterTurnCW(stickers, face), face);
		return applyQuarterTurnCW(applyQuarterTurnCW(applyQuarterTurnCW(stickers, face), face), face);
	}
	function invertMove(move) {
		const face = move[0];
		const suffix = move.slice(1);
		if (suffix === "2") return move;
		if (suffix === "'") return face;
		return `${face}'`;
	}
	function parseMoves(alg) {
		return alg.trim().split(/\s+/).filter((token) => /^[URFDLB](['2])?$/.test(token));
	}
	function isSolvedState(stickers) {
		for (let f = 0; f < 6; f++) {
			const center = stickers[f * 9 + 4];
			if (center === "X") return false;
			for (let i = 0; i < 9; i++) if (stickers[f * 9 + i] !== center) return false;
		}
		return true;
	}
	const CORNER_FACELETS = [
		[
			8,
			9,
			20
		],
		[
			6,
			18,
			38
		],
		[
			0,
			36,
			47
		],
		[
			2,
			45,
			11
		],
		[
			29,
			26,
			15
		],
		[
			27,
			44,
			24
		],
		[
			33,
			53,
			42
		],
		[
			35,
			17,
			51
		]
	];
	const CORNER_COLORS$3 = [
		[
			"U",
			"R",
			"F"
		],
		[
			"U",
			"F",
			"L"
		],
		[
			"U",
			"L",
			"B"
		],
		[
			"U",
			"B",
			"R"
		],
		[
			"D",
			"F",
			"R"
		],
		[
			"D",
			"L",
			"F"
		],
		[
			"D",
			"B",
			"L"
		],
		[
			"D",
			"R",
			"B"
		]
	];
	const EDGE_FACELETS = [
		[5, 10],
		[7, 19],
		[3, 37],
		[1, 46],
		[32, 16],
		[28, 25],
		[30, 43],
		[34, 52],
		[23, 12],
		[21, 41],
		[50, 39],
		[48, 14]
	];
	const EDGE_COLORS$2 = [
		["U", "R"],
		["U", "F"],
		["U", "L"],
		["U", "B"],
		["D", "R"],
		["D", "F"],
		["D", "L"],
		["D", "B"],
		["F", "R"],
		["F", "L"],
		["B", "L"],
		["B", "R"]
	];
	function permutationParity(perm) {
		let swaps = 0;
		const visited = new Array(perm.length).fill(false);
		for (let i = 0; i < perm.length; i++) if (!visited[i]) {
			let cycleLen = 0;
			let j = i;
			while (!visited[j]) {
				visited[j] = true;
				j = perm[j];
				cycleLen++;
			}
			if (cycleLen > 1) swaps += cycleLen - 1;
		}
		return swaps % 2;
	}
	function validateCubeState(stickers) {
		const blankCount = stickers.filter((c) => c === "X").length;
		if (blankCount > 0) return {
			valid: false,
			error: `${blankCount} sticker(s) are still uncolored. Please fill all 54 stickers on the cube.`
		};
		const counts = {
			U: 0,
			R: 0,
			F: 0,
			D: 0,
			L: 0,
			B: 0
		};
		for (const c of stickers) if (c !== "X") counts[c]++;
		for (const face of FACE_ORDER) if (counts[face] !== 9) return {
			valid: false,
			error: `${COLOR_PALETTE[face].nameVi} currently has ${counts[face]} stickers (each color must have exactly 9).`
		};
		const centerColors = FACE_ORDER.map((_, idx) => stickers[idx * 9 + 4]);
		if (new Set(centerColors).size !== 6) return {
			valid: false,
			error: "All 6 center stickers must have 6 distinct colors."
		};
		const colorToCanonicalFace = {};
		FACE_ORDER.forEach((canonicalFace, idx) => {
			colorToCanonicalFace[centerColors[idx]] = canonicalFace;
		});
		const normalized = stickers.map((c) => colorToCanonicalFace[c]);
		const cp = new Array(8).fill(-1);
		const co = new Array(8).fill(0);
		const seenCorners = /* @__PURE__ */ new Set();
		for (let i = 0; i < 8; i++) {
			const f = CORNER_FACELETS[i];
			const c0 = normalized[f[0]];
			const c1 = normalized[f[1]];
			const c2 = normalized[f[2]];
			let ori = -1;
			for (let o = 0; o < 3; o++) {
				const col = normalized[f[o]];
				if (col === "U" || col === "D") {
					ori = o;
					break;
				}
			}
			if (ori === -1) return {
				valid: false,
				error: "Invalid corner piece detected (missing White or Yellow sticker). Please check the corners."
			};
			const col0 = normalized[f[ori]];
			const col1 = normalized[f[(ori + 1) % 3]];
			const col2 = normalized[f[(ori + 2) % 3]];
			let match = -1;
			for (let j = 0; j < 8; j++) if (CORNER_COLORS$3[j][0] === col0 && CORNER_COLORS$3[j][1] === col1 && CORNER_COLORS$3[j][2] === col2) {
				match = j;
				break;
			}
			if (match === -1) return {
				valid: false,
				error: `Corner (${COLOR_PALETTE[c0].nameVi} - ${COLOR_PALETTE[c1].nameVi} - ${COLOR_PALETTE[c2].nameVi}) does not exist on a standard Rubik's Cube.`
			};
			if (seenCorners.has(match)) return {
				valid: false,
				error: "Duplicate corner piece detected. Please recheck your sticker colors."
			};
			seenCorners.add(match);
			cp[i] = match;
			co[i] = ori;
		}
		if (co.reduce((acc, v) => acc + v, 0) % 3 !== 0) return {
			valid: false,
			error: "Corner twist parity error: At least one corner is twisted in a physically unsolvable orientation."
		};
		const ep = new Array(12).fill(-1);
		const eo = new Array(12).fill(0);
		const seenEdges = /* @__PURE__ */ new Set();
		for (let i = 0; i < 12; i++) {
			const f = EDGE_FACELETS[i];
			const c0 = normalized[f[0]];
			const c1 = normalized[f[1]];
			let match = -1;
			let ori = 0;
			for (let j = 0; j < 12; j++) {
				if (EDGE_COLORS$2[j][0] === c0 && EDGE_COLORS$2[j][1] === c1) {
					match = j;
					ori = 0;
					break;
				}
				if (EDGE_COLORS$2[j][0] === c1 && EDGE_COLORS$2[j][1] === c0) {
					match = j;
					ori = 1;
					break;
				}
			}
			if (match === -1) return {
				valid: false,
				error: `Edge (${COLOR_PALETTE[c0].nameVi} - ${COLOR_PALETTE[c1].nameVi}) does not exist on a standard Rubik's Cube.`
			};
			if (seenEdges.has(match)) return {
				valid: false,
				error: "Duplicate edge piece detected. Please recheck your sticker colors."
			};
			seenEdges.add(match);
			ep[i] = match;
			eo[i] = ori;
		}
		if (eo.reduce((acc, v) => acc + v, 0) % 2 !== 0) return {
			valid: false,
			error: "Edge flip parity error: An edge piece is flipped, making this state unsolvable."
		};
		if (permutationParity(cp) !== permutationParity(ep)) return {
			valid: false,
			error: "Permutation parity error: Two corners or two edges are swapped (must be physically reassembled to solve)."
		};
		return {
			valid: true,
			faceletString: normalized.join("")
		};
	}
	parseMoves("U2 D2 R2 L2 F2 B2"), parseMoves("F L F U' R U F2 L2 U' L' B D' B' L2 U"), parseMoves("U D' R L' F B' U D'"), parseMoves("U R2 F B R B2 R U2 L B2 R U' D' R2 F R' L B2 U2 F2");
	// src/cube/solutionTypes.ts
	function buildPhasedSolution(rawPhases, simplifyFn) {
		const moves = [];
		const phases = [];
		for (const phase of rawPhases) {
			const simplified = simplifyFn(phase.moves);
			if (simplified.length === 0) continue;
			phases.push({
				name: phase.name,
				start: moves.length,
				count: simplified.length
			});
			moves.push(...simplified);
		}
		return {
			moves,
			phases
		};
	}
	// src/cube/cube2x2.ts
	function isSolved2x2(stickers) {
		for (let f = 0; f < 6; f++) {
			const base = stickers[f * 4];
			if (base === "X") return false;
			for (let i = 1; i < 4; i++) if (stickers[f * 4 + i] !== base) return false;
		}
		return true;
	}
	const CORNER_FACELETS_2X2 = [
		[
			3,
			4,
			9
		],
		[
			2,
			8,
			17
		],
		[
			0,
			16,
			21
		],
		[
			1,
			20,
			5
		],
		[
			13,
			11,
			6
		],
		[
			12,
			19,
			10
		],
		[
			14,
			23,
			18
		],
		[
			15,
			7,
			22
		]
	];
	const CORNER_COLORS_2X2 = [
		[
			"U",
			"R",
			"F"
		],
		[
			"U",
			"F",
			"L"
		],
		[
			"U",
			"L",
			"B"
		],
		[
			"U",
			"B",
			"R"
		],
		[
			"D",
			"F",
			"R"
		],
		[
			"D",
			"L",
			"F"
		],
		[
			"D",
			"B",
			"L"
		],
		[
			"D",
			"R",
			"B"
		]
	];
	const OPPOSITE_COLOR = {
		U: "D",
		D: "U",
		R: "L",
		L: "R",
		F: "B",
		B: "F"
	};
	function validate2x2State(stickers) {
		const blanks = stickers.filter((c) => c === "X").length;
		if (blanks > 0) return {
			valid: false,
			error: `${blanks} sticker(s) are still uncolored. Please fill all 24 stickers on the 2x2 cube.`
		};
		const counts = {
			U: 0,
			R: 0,
			F: 0,
			D: 0,
			L: 0,
			B: 0
		};
		for (const c of stickers) if (c !== "X") counts[c]++;
		for (const face of FACE_ORDER) if (counts[face] !== 4) return {
			valid: false,
			error: `${COLOR_PALETTE[face].nameVi} currently has ${counts[face]} stickers (each color must have exactly 4).`
		};
		const dblD = stickers[14];
		const dblB = stickers[23];
		const dblL = stickers[18];
		if ((/* @__PURE__ */ new Set([
			dblD,
			dblB,
			dblL
		])).size !== 3 || OPPOSITE_COLOR[dblD] === dblB || OPPOSITE_COLOR[dblD] === dblL || OPPOSITE_COLOR[dblB] === dblL) return {
			valid: false,
			error: "The anchor Down-Back-Left (DBL) corner has an invalid color combination."
		};
		const colorToFace = {
			[dblD]: "D",
			[OPPOSITE_COLOR[dblD]]: "U",
			[dblB]: "B",
			[OPPOSITE_COLOR[dblB]]: "F",
			[dblL]: "L",
			[OPPOSITE_COLOR[dblL]]: "R"
		};
		const normalized = stickers.map((c) => colorToFace[c]);
		const cp = new Array(8).fill(-1);
		const co = new Array(8).fill(0);
		const seen = /* @__PURE__ */ new Set();
		for (let i = 0; i < 8; i++) {
			const f = CORNER_FACELETS_2X2[i];
			let ori = -1;
			for (let o = 0; o < 3; o++) {
				const col = normalized[f[o]];
				if (col === "U" || col === "D") {
					ori = o;
					break;
				}
			}
			if (ori === -1) return {
				valid: false,
				error: "A corner is missing an opposite White/Yellow sticker. Please check your colors."
			};
			const c0 = normalized[f[ori]];
			const c1 = normalized[f[(ori + 1) % 3]];
			const c2 = normalized[f[(ori + 2) % 3]];
			let match = -1;
			for (let j = 0; j < 8; j++) if (CORNER_COLORS_2X2[j][0] === c0 && CORNER_COLORS_2X2[j][1] === c1 && CORNER_COLORS_2X2[j][2] === c2) {
				match = j;
				break;
			}
			if (match === -1) return {
				valid: false,
				error: "A corner has a 3-color combination that does not exist on a standard 2x2 cube."
			};
			if (seen.has(match)) return {
				valid: false,
				error: "Duplicate corner piece detected. Please recheck your sticker colors."
			};
			seen.add(match);
			cp[i] = match;
			co[i] = ori;
		}
		if (co.reduce((a, b) => a + b, 0) % 3 !== 0) return {
			valid: false,
			error: "Corner twist parity error: A corner is twisted in an unsolvable orientation."
		};
		return {
			valid: true,
			cp,
			co
		};
	}
	const ACTIVE_SLOTS = [
		0,
		1,
		2,
		3,
		4,
		5,
		7
	];
	const SLOT_TO_IDX = {
		0: 0,
		1: 1,
		2: 2,
		3: 3,
		4: 4,
		5: 5,
		7: 6
	};
	const MOVES_URF = [
		"U",
		"U2",
		"U'",
		"R",
		"R2",
		"R'",
		"F",
		"F2",
		"F'"
	];
	const Q_CP = {
		U: [
			3,
			0,
			1,
			2,
			4,
			5,
			6,
			7
		],
		R: [
			4,
			1,
			2,
			0,
			7,
			5,
			6,
			3
		],
		F: [
			1,
			5,
			2,
			3,
			0,
			4,
			6,
			7
		]
	};
	const Q_CO = {
		U: [
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0
		],
		R: [
			2,
			0,
			0,
			1,
			1,
			0,
			0,
			2
		],
		F: [
			1,
			2,
			0,
			0,
			2,
			1,
			0,
			0
		]
	};
	function encodePerm7(p7) {
		let idx = 0;
		let factor = 720;
		const used = new Array(7).fill(false);
		for (let i = 0; i < 6; i++) {
			let smaller = 0;
			for (let v = 0; v < p7[i]; v++) if (!used[v]) smaller++;
			used[p7[i]] = true;
			idx += smaller * factor;
			factor /= 6 - i;
		}
		return idx;
	}
	function decodePerm7(idx) {
		const avail = [
			0,
			1,
			2,
			3,
			4,
			5,
			6
		];
		const res = new Array(7);
		let factor = 720;
		let rem = idx;
		for (let i = 0; i < 6; i++) {
			const q = Math.floor(rem / factor);
			rem %= factor;
			res[i] = avail.splice(q, 1)[0];
			factor /= 6 - i;
		}
		res[6] = avail[0];
		return res;
	}
	function encodeOri7(o7) {
		let idx = 0;
		for (let i = 0; i < 6; i++) idx = idx * 3 + o7[i];
		return idx;
	}
	function decodeOri7(idx) {
		const res = new Array(7).fill(0);
		let sum = 0;
		let rem = idx;
		for (let i = 5; i >= 0; i--) {
			res[i] = rem % 3;
			sum += res[i];
			rem = Math.floor(rem / 3);
		}
		res[6] = (3 - sum % 3) % 3;
		return res;
	}
	let permMoveTable = null;
	let oriMoveTable = null;
	let permDist = null;
	let oriDist = null;
	function ensure2x2Tables() {
		if (permDist && oriDist && permMoveTable && oriMoveTable) return;
		permMoveTable = /* @__PURE__ */ new Int16Array(45360);
		oriMoveTable = /* @__PURE__ */ new Int16Array(6561);
		const moveCp = [];
		const moveCo = [];
		for (const face of [
			"U",
			"R",
			"F"
		]) {
			let cp = [
				0,
				1,
				2,
				3,
				4,
				5,
				6,
				7
			];
			let co = [
				0,
				0,
				0,
				0,
				0,
				0,
				0,
				0
			];
			for (let pow = 0; pow < 3; pow++) {
				const nextCp = new Array(8);
				const nextCo = new Array(8);
				for (let i = 0; i < 8; i++) {
					const from = Q_CP[face][i];
					nextCp[i] = cp[from];
					nextCo[i] = (co[from] + Q_CO[face][i]) % 3;
				}
				cp = nextCp;
				co = nextCo;
				moveCp.push(cp);
				moveCo.push(co);
			}
		}
		for (let idx = 0; idx < 5040; idx++) {
			const p7 = decodePerm7(idx);
			for (let m = 0; m < 9; m++) {
				const np = new Array(7);
				for (let slotIdx = 0; slotIdx < 7; slotIdx++) {
					const slot8 = ACTIVE_SLOTS[slotIdx];
					const from8 = moveCp[m][slot8];
					np[slotIdx] = p7[SLOT_TO_IDX[from8]];
				}
				permMoveTable[idx * 9 + m] = encodePerm7(np);
			}
		}
		for (let idx = 0; idx < 729; idx++) {
			const o7 = decodeOri7(idx);
			for (let m = 0; m < 9; m++) {
				const no = new Array(7);
				for (let slotIdx = 0; slotIdx < 7; slotIdx++) {
					const slot8 = ACTIVE_SLOTS[slotIdx];
					const from8 = moveCp[m][slot8];
					no[slotIdx] = (o7[SLOT_TO_IDX[from8]] + moveCo[m][slot8]) % 3;
				}
				oriMoveTable[idx * 9 + m] = encodeOri7(no);
			}
		}
		permDist = (/* @__PURE__ */ new Uint8Array(5040)).fill(255);
		permDist[0] = 0;
		const pq = [0];
		let head = 0;
		while (head < pq.length) {
			const cur = pq[head++];
			const d = permDist[cur] + 1;
			const base = cur * 9;
			for (let m = 0; m < 9; m++) {
				const nxt = permMoveTable[base + m];
				if (permDist[nxt] === 255) {
					permDist[nxt] = d;
					pq.push(nxt);
				}
			}
		}
		oriDist = (/* @__PURE__ */ new Uint8Array(729)).fill(255);
		oriDist[0] = 0;
		const oq = [0];
		head = 0;
		while (head < oq.length) {
			const cur = oq[head++];
			const d = oriDist[cur] + 1;
			const base = cur * 9;
			for (let m = 0; m < 9; m++) {
				const nxt = oriMoveTable[base + m];
				if (oriDist[nxt] === 255) {
					oriDist[nxt] = d;
					oq.push(nxt);
				}
			}
		}
	}
	function solve2x2FromStickers(stickers) {
		const val = validate2x2State(stickers);
		if (!val.valid || !val.cp || !val.co) throw new Error(val.error ?? "Invalid 2x2 cube state.");
		if (isSolved2x2(stickers)) return [];
		ensure2x2Tables();
		const p7 = ACTIVE_SLOTS.map((s) => SLOT_TO_IDX[val.cp[s]]);
		const o7 = ACTIVE_SLOTS.map((s) => val.co[s]);
		const startPerm = encodePerm7(p7);
		const startOri = encodeOri7(o7);
		if (startPerm === 0 && startOri === 0) return [];
		const path = [];
		function dfs(perm, ori, g, bound, lastFace) {
			if (g + Math.max(permDist[perm], oriDist[ori]) > bound) return false;
			if (perm === 0 && ori === 0) return true;
			for (let m = 0; m < 9; m++) {
				const face = Math.floor(m / 3);
				if (face === lastFace) continue;
				path.push(m);
				if (dfs(permMoveTable[perm * 9 + m], oriMoveTable[ori * 9 + m], g + 1, bound, face)) return true;
				path.pop();
			}
			return false;
		}
		let bound = Math.max(permDist[startPerm], oriDist[startOri]);
		while (bound <= 11) {
			if (dfs(startPerm, startOri, 0, bound, -1)) return path.map((m) => MOVES_URF[m]);
			bound++;
		}
		throw new Error("Could not find a 2x2 solution.");
	}
	function solve2x2PhasedFromStickers(stickers) {
		const moves = solve2x2FromStickers(stickers);
		if (moves.length === 0) return {
			moves: [],
			phases: []
		};
		return buildPhasedSolution([{
			name: "Optimal Finish",
			moves
		}], (s) => s);
	}
	// src/cube/cube3x3Solver.ts
	function isG1Move(move) {
		const f = move[0];
		if (f === "U" || f === "D") return true;
		return move.endsWith("2");
	}
	function solve3x3PhasedFromStickers(stickers) {
		if (isSolvedState(stickers)) return {
			moves: [],
			phases: []
		};
		const val = validateCubeState(stickers);
		if (!val.valid || !val.faceletString) throw new Error(val.error ?? "Invalid 3x3 Rubik's Cube state.");
		const cube = import_cubejs.default.fromString(val.faceletString);
		if (cube.isSolved()) return {
			moves: [],
			phases: []
		};
		const moves = parseMoves(cube.solve());
		let g1Start = moves.length;
		while (g1Start > 0 && isG1Move(moves[g1Start - 1])) g1Start--;
		if (g1Start === 0 || g1Start === moves.length) return buildPhasedSolution([{
			name: "Kociemba Finish",
			moves
		}], (s) => s);
		return buildPhasedSolution([{
			name: "Phase 1 · G1 Reduction",
			moves: moves.slice(0, g1Start)
		}, {
			name: "Phase 2 · G1 Finish",
			moves: moves.slice(g1Start)
		}], (s) => s);
	}
	// src/cube/cube5x5.ts
	function createSolved5x5() {
		const arr = [];
		for (const f of FACE_ORDER) for (let i = 0; i < 25; i++) arr.push(f);
		return arr;
	}
	function stickerIndexToCoord$1(idx) {
		const faceIdx = Math.floor(idx / 25);
		const local = idx % 25;
		const row = Math.floor(local / 5);
		const col = local % 5;
		switch (FACE_ORDER[faceIdx]) {
			case "U": return {
				x: col - 2,
				y: 2,
				z: row - 2,
				nx: 0,
				ny: 1,
				nz: 0
			};
			case "D": return {
				x: col - 2,
				y: -2,
				z: 2 - row,
				nx: 0,
				ny: -1,
				nz: 0
			};
			case "F": return {
				x: col - 2,
				y: 2 - row,
				z: 2,
				nx: 0,
				ny: 0,
				nz: 1
			};
			case "B": return {
				x: 2 - col,
				y: 2 - row,
				z: -2,
				nx: 0,
				ny: 0,
				nz: -1
			};
			case "R": return {
				x: 2,
				y: 2 - row,
				z: 2 - col,
				nx: 1,
				ny: 0,
				nz: 0
			};
			case "L": return {
				x: -2,
				y: 2 - row,
				z: col - 2,
				nx: -1,
				ny: 0,
				nz: 0
			};
		}
	}
	function coordToStickerIndex$1(c) {
		let faceIdx = 0;
		let row = 0;
		let col = 0;
		if (c.ny === 1) {
			faceIdx = 0;
			row = c.z + 2;
			col = c.x + 2;
		} else if (c.nx === 1) {
			faceIdx = 1;
			row = 2 - c.y;
			col = 2 - c.z;
		} else if (c.nz === 1) {
			faceIdx = 2;
			row = 2 - c.y;
			col = c.x + 2;
		} else if (c.ny === -1) {
			faceIdx = 3;
			row = 2 - c.z;
			col = c.x + 2;
		} else if (c.nx === -1) {
			faceIdx = 4;
			row = 2 - c.y;
			col = c.z + 2;
		} else {
			faceIdx = 5;
			row = 2 - c.y;
			col = 2 - c.x;
		}
		return faceIdx * 25 + row * 5 + col;
	}
	const ALL_COORDS = Array.from({ length: 150 }, (_, i) => stickerIndexToCoord$1(i));
	function buildLayerPermCW$1(axis, coordVal, sign) {
		const perm = Array.from({ length: 150 }, (_, i) => i);
		for (let i = 0; i < 150; i++) {
			const c = ALL_COORDS[i];
			if (c[axis] !== coordVal) continue;
			let rx = c.x, ry = c.y, rz = c.z;
			let rnx = c.nx, rny = c.ny, rnz = c.nz;
			if (axis === "y") {
				if (sign === 1) {
					[rx, rz] = [-c.z, c.x];
					[rnx, rnz] = [-c.nz, c.nx];
				} else {
					[rx, rz] = [c.z, -c.x];
					[rnx, rnz] = [c.nz, -c.nx];
				}
			} else if (axis === "x") {
				if (sign === 1) {
					[ry, rz] = [c.z, -c.y];
					[rny, rnz] = [c.nz, -c.ny];
				} else {
					[ry, rz] = [-c.z, c.y];
					[rny, rnz] = [-c.nz, c.ny];
				}
			} else if (sign === 1) {
				[rx, ry] = [c.y, -c.x];
				[rnx, rny] = [c.ny, -c.nx];
			} else {
				[rx, ry] = [-c.y, c.x];
				[rnx, rny] = [-c.ny, c.nx];
			}
			const dest = coordToStickerIndex$1({
				x: rx,
				y: ry,
				z: rz,
				nx: rnx,
				ny: rny,
				nz: rnz
			});
			perm[dest] = i;
		}
		return perm;
	}
	const SLICE_PERMS = {
		U0: buildLayerPermCW$1("y", 2, 1),
		U1: buildLayerPermCW$1("y", 1, 1),
		D0: buildLayerPermCW$1("y", -2, -1),
		D1: buildLayerPermCW$1("y", -1, -1),
		R0: buildLayerPermCW$1("x", 2, 1),
		R1: buildLayerPermCW$1("x", 1, 1),
		L0: buildLayerPermCW$1("x", -2, -1),
		L1: buildLayerPermCW$1("x", -1, -1),
		F0: buildLayerPermCW$1("z", 2, 1),
		F1: buildLayerPermCW$1("z", 1, 1),
		B0: buildLayerPermCW$1("z", -2, -1),
		B1: buildLayerPermCW$1("z", -1, -1),
		M: buildLayerPermCW$1("x", 0, -1),
		E: buildLayerPermCW$1("y", 0, -1),
		S: buildLayerPermCW$1("z", 0, 1)
	};
	function applyPerm(s, perm) {
		const out = new Array(150);
		for (let i = 0; i < 150; i++) out[i] = s[perm[i]];
		return out;
	}
	function applyMove5x5(stickers, move) {
		const suffix = move.endsWith("'") ? "'" : move.endsWith("2") ? "2" : "";
		const base = suffix ? move.slice(0, -1) : move;
		const turns = suffix === "2" ? 2 : suffix === "'" ? 3 : 1;
		let cur = stickers;
		for (let t = 0; t < turns; t++) if (base === "M" || base === "E" || base === "S") cur = applyPerm(cur, SLICE_PERMS[base]);
		else if (base.endsWith("w")) {
			const f = base[0];
			cur = applyPerm(cur, SLICE_PERMS[`${f}0`]);
			cur = applyPerm(cur, SLICE_PERMS[`${f}1`]);
		} else if (base.startsWith("2")) {
			const f = base[1];
			cur = applyPerm(cur, SLICE_PERMS[`${f}1`]);
		} else cur = applyPerm(cur, SLICE_PERMS[`${base}0`]);
		return cur;
	}
	function isSolved5x5(stickers) {
		for (let f = 0; f < 6; f++) {
			const center = stickers[f * 25 + 12];
			if (center === "X") return false;
			for (let i = 0; i < 25; i++) if (stickers[f * 25 + i] !== center) return false;
		}
		return true;
	}
	const CORNER_5X5_FACELETS = [
		[
			24,
			25,
			54
		],
		[
			20,
			50,
			104
		],
		[
			0,
			100,
			129
		],
		[
			4,
			125,
			29
		],
		[
			79,
			74,
			45
		],
		[
			75,
			124,
			70
		],
		[
			95,
			149,
			120
		],
		[
			99,
			49,
			145
		]
	];
	const CORNER_COLORS$2 = [
		[
			"U",
			"R",
			"F"
		],
		[
			"U",
			"F",
			"L"
		],
		[
			"U",
			"L",
			"B"
		],
		[
			"U",
			"B",
			"R"
		],
		[
			"D",
			"F",
			"R"
		],
		[
			"D",
			"L",
			"F"
		],
		[
			"D",
			"B",
			"L"
		],
		[
			"D",
			"R",
			"B"
		]
	];
	const MIDGE_5X5_FACELETS = [
		[14, 27],
		[22, 52],
		[10, 102],
		[2, 127],
		[89, 47],
		[77, 72],
		[85, 122],
		[97, 147],
		[64, 35],
		[60, 114],
		[139, 110],
		[135, 39]
	];
	const EDGE_COLORS$1 = [
		["U", "R"],
		["U", "F"],
		["U", "L"],
		["U", "B"],
		["D", "R"],
		["D", "F"],
		["D", "L"],
		["D", "B"],
		["F", "R"],
		["F", "L"],
		["B", "L"],
		["B", "R"]
	];
	const WING_FACELETS = [
		[9, 28],
		[26, 19],
		[51, 21],
		[23, 53],
		[101, 5],
		[15, 103],
		[1, 128],
		[126, 3],
		[84, 46],
		[48, 94],
		[76, 71],
		[73, 78],
		[123, 80],
		[90, 121],
		[148, 96],
		[98, 146],
		[59, 30],
		[40, 69],
		[109, 55],
		[65, 119],
		[134, 105],
		[115, 144],
		[34, 130],
		[140, 44]
	];
	const WING_TARGET_SWAPPED = (() => {
		const solved = createSolved5x5();
		return WING_FACELETS.map(([f0], w) => {
			const [m0] = MIDGE_5X5_FACELETS[Math.floor(w / 2)];
			return solved[f0] !== solved[m0];
		});
	})();
	const X_CENTER_OFFSETS = [
		6,
		8,
		16,
		18
	];
	const T_CENTER_OFFSETS = [
		7,
		11,
		13,
		17
	];
	function permParity$3(perm) {
		let swaps = 0;
		const vis = new Array(perm.length).fill(false);
		for (let i = 0; i < perm.length; i++) if (!vis[i]) {
			let len = 0;
			let j = i;
			while (!vis[j]) {
				vis[j] = true;
				j = perm[j];
				len++;
			}
			if (len > 1) swaps += len - 1;
		}
		return swaps % 2;
	}
	function validate5x5State(stickers) {
		const blanks = stickers.filter((c) => c === "X").length;
		if (blanks > 0) return {
			valid: false,
			error: `${blanks} sticker(s) are still uncolored. Please fill all 150 stickers on the 5x5 cube.`
		};
		const counts = {
			U: 0,
			R: 0,
			F: 0,
			D: 0,
			L: 0,
			B: 0
		};
		for (const c of stickers) if (c !== "X") counts[c]++;
		for (const face of FACE_ORDER) if (counts[face] !== 25) return {
			valid: false,
			error: `${COLOR_PALETTE[face].nameVi} currently has ${counts[face]} stickers (each color must have exactly 25).`
		};
		const centerColors = FACE_ORDER.map((_, f) => stickers[f * 25 + 12]);
		if (new Set(centerColors).size !== 6) return {
			valid: false,
			error: "All 6 fixed center stickers must have 6 distinct colors."
		};
		const mapColor = {};
		FACE_ORDER.forEach((f, idx) => {
			mapColor[centerColors[idx]] = f;
		});
		const norm = stickers.map((c) => mapColor[c]);
		const xCounts = {
			U: 0,
			R: 0,
			F: 0,
			D: 0,
			L: 0,
			B: 0
		};
		const tCounts = {
			U: 0,
			R: 0,
			F: 0,
			D: 0,
			L: 0,
			B: 0
		};
		for (let f = 0; f < 6; f++) {
			for (const off of X_CENTER_OFFSETS) xCounts[norm[f * 25 + off]]++;
			for (const off of T_CENTER_OFFSETS) tCounts[norm[f * 25 + off]]++;
		}
		for (const f of FACE_ORDER) {
			if (xCounts[f] !== 4) return {
				valid: false,
				error: `Diagonal center (X-center) for ${COLOR_PALETTE[f].nameVi} has ${xCounts[f]} stickers (must be 4 per color).`
			};
			if (tCounts[f] !== 4) return {
				valid: false,
				error: `Orthogonal center (T-center) for ${COLOR_PALETTE[f].nameVi} has ${tCounts[f]} stickers (must be 4 per color).`
			};
		}
		const cp = new Array(8);
		const co = new Array(8);
		const seenC = /* @__PURE__ */ new Set();
		for (let i = 0; i < 8; i++) {
			const f = CORNER_5X5_FACELETS[i];
			let ori = -1;
			for (let o = 0; o < 3; o++) if (norm[f[o]] === "U" || norm[f[o]] === "D") {
				ori = o;
				break;
			}
			if (ori === -1) return {
				valid: false,
				error: "Invalid corner piece detected (missing White/Yellow sticker)."
			};
			const c0 = norm[f[ori]];
			const c1 = norm[f[(ori + 1) % 3]];
			const c2 = norm[f[(ori + 2) % 3]];
			let match = -1;
			for (let j = 0; j < 8; j++) if (CORNER_COLORS$2[j][0] === c0 && CORNER_COLORS$2[j][1] === c1 && CORNER_COLORS$2[j][2] === c2) {
				match = j;
				break;
			}
			if (match === -1 || seenC.has(match)) return {
				valid: false,
				error: "The 8 corner pieces contain duplicates or invalid colors for a standard 5x5 cube."
			};
			seenC.add(match);
			cp[i] = match;
			co[i] = ori;
		}
		if (co.reduce((a, b) => a + b, 0) % 3 !== 0) return {
			valid: false,
			error: "Corner twist parity error: A corner is twisted in an unsolvable orientation."
		};
		const ep = new Array(12);
		const eo = new Array(12);
		const seenE = /* @__PURE__ */ new Set();
		for (let i = 0; i < 12; i++) {
			const [f0, f1] = MIDGE_5X5_FACELETS[i];
			const c0 = norm[f0];
			const c1 = norm[f1];
			let match = -1;
			let ori = 0;
			for (let j = 0; j < 12; j++) {
				if (EDGE_COLORS$1[j][0] === c0 && EDGE_COLORS$1[j][1] === c1) {
					match = j;
					ori = 0;
					break;
				}
				if (EDGE_COLORS$1[j][0] === c1 && EDGE_COLORS$1[j][1] === c0) {
					match = j;
					ori = 1;
					break;
				}
			}
			if (match === -1 || seenE.has(match)) return {
				valid: false,
				error: "Duplicate or invalid middle edge (midge) piece detected."
			};
			seenE.add(match);
			ep[i] = match;
			eo[i] = ori;
		}
		if (eo.reduce((a, b) => a + b, 0) % 2 !== 0) return {
			valid: false,
			error: "Midge flip error: A middle edge piece is flipped."
		};
		if (permParity$3(cp) !== permParity$3(ep)) return {
			valid: false,
			error: "Corner-midge parity error: Cannot be solved without physical reassembly."
		};
		const seenWings = /* @__PURE__ */ new Set();
		const validWingKeys = /* @__PURE__ */ new Set();
		for (const [a, b] of EDGE_COLORS$1) {
			validWingKeys.add(`${a}${b}`);
			validWingKeys.add(`${b}${a}`);
		}
		for (let i = 0; i < 24; i++) {
			const [f0, f1] = WING_FACELETS[i];
			const key = `${norm[f0]}${norm[f1]}`;
			if (!validWingKeys.has(key) || seenWings.has(key)) return {
				valid: false,
				error: "Duplicate or invalid wing edge color pairs detected."
			};
			seenWings.add(key);
		}
		return {
			valid: true,
			normalized: norm
		};
	}
	function invert5x5Move(m) {
		if (m.endsWith("2")) return m;
		if (m.endsWith("'")) return m.slice(0, -1);
		return `${m}'`;
	}
	function applySeq5x5(s, seq) {
		let cur = s;
		for (const m of seq) cur = applyMove5x5(cur, m);
		return cur;
	}
	const FACE_TO_CODE$1 = {
		U: 0,
		R: 1,
		F: 2,
		D: 3,
		L: 4,
		B: 5
	};
	const CENTER_OFFSETS_5X5 = [...X_CENTER_OFFSETS, ...T_CENTER_OFFSETS];
	const IS_CENTER_OFFSET_5X5 = /* @__PURE__ */ new Uint8Array(25);
	for (const off of CENTER_OFFSETS_5X5) IS_CENTER_OFFSET_5X5[off] = 1;
	const STICKER_TO_WING_5X5 = (/* @__PURE__ */ new Int8Array(150)).fill(-1);
	const STICKER_WING_SIDE_5X5 = (/* @__PURE__ */ new Int8Array(150)).fill(-1);
	for (let w = 0; w < 24; w++) {
		const [f0, f1] = WING_FACELETS[w];
		STICKER_TO_WING_5X5[f0] = w;
		STICKER_WING_SIDE_5X5[f0] = 0;
		STICKER_TO_WING_5X5[f1] = w;
		STICKER_WING_SIDE_5X5[f1] = 1;
	}
	const SLICE_PERMS_I16 = {};
	for (const k of Object.keys(SLICE_PERMS)) SLICE_PERMS_I16[k] = Int16Array.from(SLICE_PERMS[k]);
	function applyPermI16InPlace(src, perm, dst) {
		for (let i = 0; i < 150; i++) dst[i] = src[perm[i]];
	}
	const ALL_SLICES_FOR_COMMS = [
		"2U",
		"2U'",
		"2U2",
		"2D",
		"2D'",
		"2D2",
		"2R",
		"2R'",
		"2R2",
		"2L",
		"2L'",
		"2L2",
		"2F",
		"2F'",
		"2F2",
		"2B",
		"2B'",
		"2B2",
		"M",
		"M'",
		"M2",
		"E",
		"E'",
		"E2",
		"S",
		"S'",
		"S2"
	];
	const ALL_OUTER_FOR_COMMS = [
		"U",
		"U'",
		"U2",
		"D",
		"D'",
		"D2",
		"R",
		"R'",
		"R2",
		"L",
		"L'",
		"L2",
		"F",
		"F'",
		"F2",
		"B",
		"B'",
		"B2"
	];
	const OUTER_TURNS = [
		"U",
		"U'",
		"U2",
		"R",
		"R'",
		"R2",
		"F",
		"F'",
		"F2",
		"D",
		"D'",
		"D2",
		"L",
		"L'",
		"L2",
		"B",
		"B'",
		"B2"
	];
	const movePerm5x5Cache = /* @__PURE__ */ new Map();
	function getMovePerm5x5I16(move) {
		let p = movePerm5x5Cache.get(move);
		if (p) return p;
		const suffix = move.endsWith("'") ? "'" : move.endsWith("2") ? "2" : "";
		const b = suffix ? move.slice(0, -1) : move;
		const turns = suffix === "2" ? 2 : suffix === "'" ? 3 : 1;
		const cur = /* @__PURE__ */ new Int16Array(150);
		const nxt = /* @__PURE__ */ new Int16Array(150);
		for (let i = 0; i < 150; i++) cur[i] = i;
		for (let t = 0; t < turns; t++) if (b === "M" || b === "E" || b === "S") {
			applyPermI16InPlace(cur, SLICE_PERMS_I16[b], nxt);
			cur.set(nxt);
		} else if (b.endsWith("w")) {
			const f = b[0];
			applyPermI16InPlace(cur, SLICE_PERMS_I16[`${f}0`], nxt);
			applyPermI16InPlace(nxt, SLICE_PERMS_I16[`${f}1`], cur);
		} else if (b.startsWith("2")) {
			applyPermI16InPlace(cur, SLICE_PERMS_I16[`${b[1]}1`], nxt);
			cur.set(nxt);
		} else {
			applyPermI16InPlace(cur, SLICE_PERMS_I16[`${b}0`], nxt);
			cur.set(nxt);
		}
		p = cur;
		movePerm5x5Cache.set(move, p);
		return p;
	}
	function buildOuterPermI16(seq) {
		let cur = /* @__PURE__ */ new Int16Array(150);
		let nxt = /* @__PURE__ */ new Int16Array(150);
		for (let i = 0; i < 150; i++) cur[i] = i;
		for (const m of seq) {
			const mp = getMovePerm5x5I16(m);
			applyPermI16InPlace(cur, mp, nxt);
			const tmp = cur;
			cur = nxt;
			nxt = tmp;
		}
		return cur;
	}
	let cachedSetups5x5 = null;
	function getCachedSetups5x5() {
		if (cachedSetups5x5) return cachedSetups5x5;
		const makeSetup = (moves, tier) => {
			const undo = [...moves].reverse().map(invert5x5Move);
			let facesMask = 0;
			for (const m of moves) facesMask |= 1 << FACE_TO_CODE$1[m[0]];
			return {
				moves,
				undo,
				len: moves.length,
				tier,
				facesMask,
				setupPerm: buildOuterPermI16(moves)
			};
		};
		const tier0 = [makeSetup([], 0)];
		const tier1 = OUTER_TURNS.map((m) => makeSetup([m], 1));
		const tier2 = [];
		for (const m1 of OUTER_TURNS) for (const m2 of OUTER_TURNS) if (m1[0] !== m2[0]) tier2.push(makeSetup([m1, m2], 2));
		cachedSetups5x5 = [
			tier0,
			tier1,
			tier2
		];
		return cachedSetups5x5;
	}
	let cachedCenterComms = null;
	function getCenterComms() {
		if (cachedCenterComms) return cachedCenterComms;
		const list = [];
		const seenEffects = /* @__PURE__ */ new Set();
		const axisOf = (ch) => ch === "U" || ch === "D" || ch === "E" ? "y" : ch === "R" || ch === "L" || ch === "M" ? "x" : "z";
		const bufA = /* @__PURE__ */ new Int16Array(150);
		const bufB = /* @__PURE__ */ new Int16Array(150);
		for (const s1 of ALL_SLICES_FOR_COMMS) {
			const s1Axis = axisOf(s1[0] === "2" ? s1[1] : s1[0]);
			const s1Inv = invert5x5Move(s1);
			const pS1 = getMovePerm5x5I16(s1);
			const pS1Inv = getMovePerm5x5I16(s1Inv);
			for (const f of ALL_OUTER_FOR_COMMS) {
				const fAxis = axisOf(f[0]);
				if (s1Axis === fAxis) continue;
				const fInv = invert5x5Move(f);
				const pF = getMovePerm5x5I16(f);
				const pFInv = getMovePerm5x5I16(fInv);
				for (const s2 of ALL_SLICES_FOR_COMMS) {
					if (s1[0] === s2[0] && (s1 === s2 || s1 === invert5x5Move(s2))) continue;
					if (axisOf(s2[0] === "2" ? s2[1] : s2[0]) === fAxis) continue;
					const s2Inv = invert5x5Move(s2);
					const pS2 = getMovePerm5x5I16(s2);
					const pS2Inv = getMovePerm5x5I16(s2Inv);
					for (let i = 0; i < 150; i++) bufA[i] = i;
					applyPermI16InPlace(bufA, pS1, bufB);
					applyPermI16InPlace(bufB, pF, bufA);
					applyPermI16InPlace(bufA, pS2, bufB);
					applyPermI16InPlace(bufB, pFInv, bufA);
					applyPermI16InPlace(bufA, pS1Inv, bufB);
					applyPermI16InPlace(bufB, pF, bufA);
					applyPermI16InPlace(bufA, pS2Inv, bufB);
					applyPermI16InPlace(bufB, pFInv, bufA);
					const changedIdxArr = [];
					const changedSrcArr = [];
					let nonCenterChanged = false;
					let touchedFacesMask = 0;
					for (let i = 0; i < 150; i++) {
						const src = bufA[i];
						if (src !== i) {
							if (IS_CENTER_OFFSET_5X5[i % 25]) {
								changedIdxArr.push(i);
								changedSrcArr.push(src);
								touchedFacesMask |= 1 << (i / 25 | 0);
							} else {
								nonCenterChanged = true;
								break;
							}
						}
					}
					if (!nonCenterChanged && changedIdxArr.length === 3) {
						const sig = `${changedIdxArr[0]}:${changedSrcArr[0]},${changedIdxArr[1]}:${changedSrcArr[1]},${changedIdxArr[2]}:${changedSrcArr[2]}`;
						if (!seenEffects.has(sig)) {
							seenEffects.add(sig);
							list.push({
								moves: [
									s1,
									f,
									s2,
									fInv,
									s1Inv,
									f,
									s2Inv,
									fInv
								],
								changedIdx: Int16Array.from(changedIdxArr),
								changedSrc: Int16Array.from(changedSrcArr),
								touchedFacesMask,
								perm: Int16Array.from(bufA)
							});
						}
					}
				}
			}
		}
		cachedCenterComms = list;
		return list;
	}
	let cachedShortCenterMacros = null;
	function getShortCenterMacros5x5() {
		if (cachedShortCenterMacros) return cachedShortCenterMacros;
		const list = [];
		const seen = /* @__PURE__ */ new Set();
		const bufA = /* @__PURE__ */ new Int16Array(150);
		const bufB = /* @__PURE__ */ new Int16Array(150);
		const axisOf = (token) => {
			const ch = token.startsWith("2") ? token[1] : token[0];
			if (ch === "U" || ch === "D" || ch === "E") return "y";
			if (ch === "R" || ch === "L" || ch === "M") return "x";
			return "z";
		};
		const addMacro = (moves) => {
			for (let i = 0; i < 150; i++) bufA[i] = i;
			for (const m of moves) {
				applyPermI16InPlace(bufA, getMovePerm5x5I16(m), bufB);
				bufA.set(bufB);
			}
			for (let f = 0; f < 6; f++) {
				const midIdx = f * 25 + 12;
				if (bufA[midIdx] !== midIdx) return;
			}
			let touchedFacesMask = 0;
			const changedIdxArr = [];
			const changedSrcArr = [];
			const sigParts = [];
			for (let f = 0; f < 6; f++) {
				let broken = false;
				for (const off of CENTER_OFFSETS_5X5) {
					const idx = f * 25 + off;
					const src = bufA[idx];
					if ((src / 25 | 0) !== f) broken = true;
					if (src !== idx) {
						changedIdxArr.push(idx);
						changedSrcArr.push(src);
						sigParts.push(`${idx}:${src}`);
					}
				}
				if (broken) touchedFacesMask |= 1 << f;
			}
			if (sigParts.length === 0) return;
			const sig = sigParts.join(",");
			if (seen.has(sig)) return;
			seen.add(sig);
			list.push({
				moves,
				perm: Int16Array.from(bufA),
				touchedFacesMask,
				changedIdx: Int16Array.from(changedIdxArr),
				changedSrc: Int16Array.from(changedSrcArr)
			});
		};
		const wideBases = [
			"Uw",
			"Dw",
			"Rw",
			"Lw",
			"Fw",
			"Bw"
		];
		const nonFixedSlices = ALL_SLICES_FOR_COMMS.filter((s) => s[0] !== "M" && s[0] !== "E" && s[0] !== "S");
		const wideAndSlices = [...ALL_SLICES_FOR_COMMS];
		for (const w of wideBases) wideAndSlices.push(w, `${w}'`, `${w}2`);
		for (const s of nonFixedSlices) addMacro([s]);
		for (const w of wideBases) {
			addMacro([w]);
			addMacro([`${w}'`]);
			addMacro([`${w}2`]);
		}
		for (const s of wideAndSlices) {
			const sAx = axisOf(s);
			const sInv = invert5x5Move(s);
			for (const f of ALL_OUTER_FOR_COMMS) {
				if (axisOf(f) === sAx) continue;
				addMacro([
					s,
					f,
					sInv
				]);
			}
		}
		list.sort((a, b) => a.moves.length - b.moves.length);
		cachedShortCenterMacros = list;
		return list;
	}
	function stickersToU8(s) {
		const out = /* @__PURE__ */ new Uint8Array(150);
		for (let i = 0; i < 150; i++) out[i] = FACE_TO_CODE$1[s[i]];
		return out;
	}
	function applySeqU8InPlace(cur, scratch, seq) {
		for (const m of seq) {
			const mp = getMovePerm5x5I16(m);
			for (let i = 0; i < 150; i++) scratch[i] = cur[mp[i]];
			cur.set(scratch);
		}
	}
	function solveCenters5x5(startStickers) {
		const curU8 = stickersToU8(startStickers);
		const scratchU8 = /* @__PURE__ */ new Uint8Array(150);
		const allMoves = [];
		const shortMacros = getShortCenterMacros5x5();
		const comms = getCenterComms();
		const allSetups = getCachedSetups5x5();
		const solveFaceOrder = [
			"U",
			"D",
			"F",
			"B",
			"L"
		];
		let solvedMask = 0;
		for (const targetFace of solveFaceOrder) {
			const faceIdx = FACE_TO_CODE$1[targetFace];
			const faceBit = 1 << faceIdx;
			const faceStart = faceIdx * 25;
			const faceEnd = faceStart + 25;
			const targetSlots = CENTER_OFFSETS_5X5.map((o) => faceStart + o);
			const eligibleShorts = shortMacros.filter((m) => (m.touchedFacesMask & solvedMask) === 0);
			const eligibleComms = comms.filter((comm) => (comm.touchedFacesMask & faceBit) !== 0 && (comm.touchedFacesMask & solvedMask) === 0);
			const shortSetups0 = allSetups[0];
			const shortSetups1 = allSetups[1].filter((s) => (s.facesMask & solvedMask) === 0);
			const shortSetupTiers = [shortSetups0, shortSetups1];
			const commSetupTiers = [
				shortSetups0,
				shortSetups1,
				allSetups[2].filter((s) => (s.facesMask & solvedMask) === 0)
			];
			const countWrong = () => {
				let w = 0;
				for (let i = 0; i < 8; i++) if (curU8[targetSlots[i]] !== faceIdx) w++;
				return w;
			};
			let wrongCountBefore = countWrong();
			let safety = 0;
			while (wrongCountBefore > 0 && safety++ < 48) {
				let bestMoves = null;
				let bestScore = -1;
				for (let tierIdx = 0; tierIdx < 2; tierIdx++) {
					const setups = shortSetupTiers[tierIdx];
					for (let si = 0; si < setups.length; si++) {
						const setup = setups[si];
						const S = setup.setupPerm;
						const baseLen = setup.len << 1;
						for (let mi = 0; mi < eligibleShorts.length; mi++) {
							const macro = eligibleShorts[mi];
							const mLen = macro.moves.length;
							if (tierIdx === 1 && mLen === 3 && bestScore >= 600) break;
							const cIdx = macro.changedIdx;
							const cSrc = macro.changedSrc;
							let delta = 0;
							for (let k = 0; k < cIdx.length; k++) {
								const idx = cIdx[k];
								if (idx >= faceStart && idx < faceEnd) {
									const oldW = curU8[S[idx]] !== faceIdx ? 1 : 0;
									const newW = curU8[S[cSrc[k]]] !== faceIdx ? 1 : 0;
									delta += oldW - newW;
								}
							}
							if (delta > 0) {
								const wrongAfter = wrongCountBefore - delta;
								const score = delta * 1e3 / (baseLen + mLen) + (wrongAfter === 0 ? 500 : 0);
								if (score > bestScore) {
									bestScore = score;
									bestMoves = [
										...setup.moves,
										...macro.moves,
										...setup.undo
									];
								}
							}
						}
						if (bestMoves && bestScore >= 900) break;
					}
					if (bestMoves && bestScore >= 900) break;
				}
				if (!bestMoves || bestScore < 240) outerSearch: for (let tierIdx = 0; tierIdx < commSetupTiers.length; tierIdx++) {
					const setups = commSetupTiers[tierIdx];
					for (let si = 0; si < setups.length; si++) {
						const setup = setups[si];
						const S = setup.setupPerm;
						const totalLen = (setup.len << 1) + 8;
						for (let ci = 0; ci < eligibleComms.length; ci++) {
							const comm = eligibleComms[ci];
							const cIdx = comm.changedIdx;
							const cSrc = comm.changedSrc;
							let delta = 0;
							for (let k = 0; k < 3; k++) {
								const idx = cIdx[k];
								if (idx >= faceStart && idx < faceEnd) {
									const oldW = curU8[S[idx]] !== faceIdx ? 1 : 0;
									const newW = curU8[S[cSrc[k]]] !== faceIdx ? 1 : 0;
									delta += oldW - newW;
								}
							}
							if (delta > 0) {
								const wrongAfter = wrongCountBefore - delta;
								const score = delta * 1e3 / totalLen + (wrongAfter === 0 ? 500 : 0);
								if (score > bestScore) {
									bestScore = score;
									bestMoves = [
										...setup.moves,
										...comm.moves,
										...setup.undo
									];
									if (wrongAfter === 0 || tierIdx === 2 && delta >= 2) break outerSearch;
								}
							}
						}
					}
					if (bestMoves && bestScore >= 240) break;
				}
				if (!bestMoves) throw new Error(`Unable to complete center face ${targetFace}.`);
				applySeqU8InPlace(curU8, scratchU8, bestMoves);
				allMoves.push(...bestMoves);
				wrongCountBefore = countWrong();
			}
			solvedMask |= faceBit;
		}
		return {
			stickers: applySeq5x5(startStickers, allMoves),
			moves: allMoves
		};
	}
	const SLICE_FOR_WINGS = [
		"2U",
		"2U'",
		"2U2",
		"2D",
		"2D'",
		"2D2",
		"2R",
		"2R'",
		"2R2",
		"2L",
		"2L'",
		"2L2",
		"2F",
		"2F'",
		"2F2",
		"2B",
		"2B'",
		"2B2"
	];
	let cachedWingComms = null;
	function getWingComms() {
		if (cachedWingComms) return cachedWingComms;
		const list = [];
		const seenEffects = /* @__PURE__ */ new Set();
		const bufA = /* @__PURE__ */ new Int16Array(150);
		const bufB = /* @__PURE__ */ new Int16Array(150);
		for (const s1 of SLICE_FOR_WINGS) {
			const s1Inv = invert5x5Move(s1);
			const pS1 = getMovePerm5x5I16(s1);
			const pS1Inv = getMovePerm5x5I16(s1Inv);
			for (const f1 of OUTER_TURNS) {
				const f1Inv = invert5x5Move(f1);
				const pF1 = getMovePerm5x5I16(f1);
				const pF1Inv = getMovePerm5x5I16(f1Inv);
				for (const f2 of OUTER_TURNS) {
					if (f1[0] === f2[0]) continue;
					const f2Inv = invert5x5Move(f2);
					const pF2 = getMovePerm5x5I16(f2);
					const pF2Inv = getMovePerm5x5I16(f2Inv);
					for (let i = 0; i < 150; i++) bufA[i] = i;
					applyPermI16InPlace(bufA, pS1, bufB);
					applyPermI16InPlace(bufB, pF1, bufA);
					applyPermI16InPlace(bufA, pF2, bufB);
					applyPermI16InPlace(bufB, pF1Inv, bufA);
					applyPermI16InPlace(bufA, pS1Inv, bufB);
					applyPermI16InPlace(bufB, pF1, bufA);
					applyPermI16InPlace(bufA, pF2Inv, bufB);
					applyPermI16InPlace(bufB, pF1Inv, bufA);
					let nonWingChanged = false;
					const changedStickers = [];
					for (let i = 0; i < 150; i++) if (bufA[i] !== i) {
						if (IS_CENTER_OFFSET_5X5[i % 25]) {
							nonWingChanged = true;
							break;
						}
						changedStickers.push(i);
					}
					if (!nonWingChanged && changedStickers.length === 6) {
						const wings = [];
						for (let w = 0; w < 24; w++) {
							const [a, b] = WING_FACELETS[w];
							if (bufA[a] !== a || bufA[b] !== b) wings.push(w);
						}
						if (wings.length === 3) {
							const sig = changedStickers.map((idx) => `${idx}:${bufA[idx]}`).join(",");
							if (!seenEffects.has(sig)) {
								seenEffects.add(sig);
								const f0s = [
									WING_FACELETS[wings[0]][0],
									WING_FACELETS[wings[1]][0],
									WING_FACELETS[wings[2]][0]
								];
								const f1s = [
									WING_FACELETS[wings[0]][1],
									WING_FACELETS[wings[1]][1],
									WING_FACELETS[wings[2]][1]
								];
								list.push({
									moves: [
										s1,
										f1,
										f2,
										f1Inv,
										s1Inv,
										f1,
										f2Inv,
										f1Inv
									],
									perm: Int16Array.from(bufA),
									wingF0: Int16Array.from(f0s),
									wingF1: Int16Array.from(f1s),
									wingSrc0: Int16Array.from(f0s.map((idx) => bufA[idx])),
									wingSrc1: Int16Array.from(f1s.map((idx) => bufA[idx]))
								});
							}
						}
					}
				}
			}
		}
		cachedWingComms = list;
		return list;
	}
	const WING_PARITY_SEQ = [
		"2R2",
		"B2",
		"U2",
		"2L",
		"U2",
		"2R'",
		"U2",
		"2R",
		"U2",
		"F2",
		"2R",
		"F2",
		"2L'",
		"B2",
		"2R2"
	];
	function solveWings5x5(startStickers) {
		const curU8 = stickersToU8(startStickers);
		const scratchU8 = /* @__PURE__ */ new Uint8Array(150);
		const allMoves = [];
		const wingComms = getWingComms();
		const setupTiers = getCachedSetups5x5();
		const wingF0 = Int16Array.from(WING_FACELETS.map(([a]) => a));
		const wingF1 = Int16Array.from(WING_FACELETS.map(([, b]) => b));
		const target0 = /* @__PURE__ */ new Uint8Array(24);
		const target1 = /* @__PURE__ */ new Uint8Array(24);
		const loadTargets = (s) => {
			for (let w = 0; w < 24; w++) {
				const [m0, m1] = MIDGE_5X5_FACELETS[w >> 1];
				if (WING_TARGET_SWAPPED[w]) {
					target0[w] = s[m1];
					target1[w] = s[m0];
				} else {
					target0[w] = s[m0];
					target1[w] = s[m1];
				}
			}
		};
		const countUnsolved = (s) => {
			let wrong = 0;
			for (let w = 0; w < 24; w++) if (s[wingF0[w]] !== target0[w] || s[wingF1[w]] !== target1[w]) wrong++;
			return wrong;
		};
		const wingStateSig = (s) => {
			let out = "";
			for (let w = 0; w < 24; w++) out += String.fromCharCode(48 + s[wingF0[w]], 48 + s[wingF1[w]]);
			return out;
		};
		const getWingPermParity = (s) => {
			const keyToSlot = (/* @__PURE__ */ new Int8Array(36)).fill(-1);
			for (let w = 0; w < 24; w++) keyToSlot[target0[w] * 6 + target1[w]] = w;
			const perm = new Array(24);
			for (let w = 0; w < 24; w++) {
				const dest = keyToSlot[s[wingF0[w]] * 6 + s[wingF1[w]]];
				if (dest < 0) return 0;
				perm[w] = dest;
			}
			return permParity$3(perm);
		};
		loadTargets(curU8);
		if (getWingPermParity(curU8) === 1) {
			let bestParitySeq = WING_PARITY_SEQ;
			scratchU8.set(curU8);
			const tmp = /* @__PURE__ */ new Uint8Array(150);
			applySeqU8InPlace(scratchU8, tmp, WING_PARITY_SEQ);
			loadTargets(scratchU8);
			let bestWrong = countUnsolved(scratchU8);
			for (const m of OUTER_TURNS) {
				const seq = [
					m,
					...WING_PARITY_SEQ,
					invert5x5Move(m)
				];
				scratchU8.set(curU8);
				applySeqU8InPlace(scratchU8, tmp, seq);
				loadTargets(scratchU8);
				const w = countUnsolved(scratchU8);
				if (w < bestWrong) {
					bestWrong = w;
					bestParitySeq = seq;
				}
			}
			applySeqU8InPlace(curU8, tmp, bestParitySeq);
			allMoves.push(...bestParitySeq);
		}
		loadTargets(curU8);
		const visited = /* @__PURE__ */ new Set([wingStateSig(curU8)]);
		const candBuf = /* @__PURE__ */ new Uint8Array(150);
		let wrongBefore = countUnsolved(curU8);
		let safety = 0;
		const evalWingDelta = (S, comm) => {
			let delta = 0;
			const wf0 = comm.wingF0;
			const wf1 = comm.wingF1;
			const ws0 = comm.wingSrc0;
			const ws1 = comm.wingSrc1;
			for (let k = 0; k < 3; k++) {
				const dstA = S[wf0[k]];
				const dstB = S[wf1[k]];
				const w = STICKER_TO_WING_5X5[dstA];
				const t0 = target0[w];
				const t1 = target1[w];
				const swapped = STICKER_WING_SIDE_5X5[dstA] === 1;
				const oldOk = swapped ? curU8[dstA] === t1 && curU8[dstB] === t0 : curU8[dstA] === t0 && curU8[dstB] === t1;
				const newC0 = curU8[S[ws0[k]]];
				const newC1 = curU8[S[ws1[k]]];
				const newOk = swapped ? newC0 === t1 && newC1 === t0 : newC0 === t0 && newC1 === t1;
				if (newOk !== oldOk) delta += newOk ? 1 : -1;
			}
			return delta;
		};
		while (wrongBefore > 0 && safety++ < 110) {
			let bestSeq = null;
			let bestScore = -1;
			searchLoop: for (let tierIdx = 0; tierIdx < setupTiers.length; tierIdx++) {
				if (tierIdx === 2 && bestSeq) break;
				const setups = setupTiers[tierIdx];
				for (let si = 0; si < setups.length; si++) {
					const setup = setups[si];
					const S = setup.setupPerm;
					const totalLen = (setup.len << 1) + 8;
					for (let ci = 0; ci < wingComms.length; ci++) {
						const comm = wingComms[ci];
						const delta = evalWingDelta(S, comm);
						if (delta > 0) {
							const wAfter = wrongBefore - delta;
							const score = delta * 1e3 / totalLen + (wAfter === 0 ? 500 : 0);
							if (score > bestScore) {
								bestScore = score;
								bestSeq = [
									...setup.moves,
									...comm.moves,
									...setup.undo
								];
								if (wAfter === 0 || tierIdx <= 1 && delta >= 3) break searchLoop;
								if (tierIdx === 2 && delta >= 2) break searchLoop;
							}
						}
					}
				}
				if (bestSeq && tierIdx === 0 && bestScore >= 240) break;
			}
			if (!bestSeq) for (const pass of [
				{
					maxIncrease: 1,
					requireFixedOne: true
				},
				{
					maxIncrease: 2,
					requireFixedOne: true
				},
				{
					maxIncrease: 2,
					requireFixedOne: false
				}
			]) {
				if (bestSeq) break;
				fallbackLoop: for (let tierIdx = 0; tierIdx < setupTiers.length; tierIdx++) {
					const setups = setupTiers[tierIdx];
					for (let si = 0; si < setups.length; si++) {
						const setup = setups[si];
						const S = setup.setupPerm;
						for (let ci = 0; ci < wingComms.length; ci++) {
							const comm = wingComms[ci];
							let delta = 0;
							let fixedOne = false;
							let touchesWrong = false;
							const wf0 = comm.wingF0;
							const wf1 = comm.wingF1;
							const ws0 = comm.wingSrc0;
							const ws1 = comm.wingSrc1;
							for (let k = 0; k < 3; k++) {
								const dstA = S[wf0[k]];
								const dstB = S[wf1[k]];
								const w = STICKER_TO_WING_5X5[dstA];
								const t0 = target0[w];
								const t1 = target1[w];
								const swapped = STICKER_WING_SIDE_5X5[dstA] === 1;
								const oldOk = swapped ? curU8[dstA] === t1 && curU8[dstB] === t0 : curU8[dstA] === t0 && curU8[dstB] === t1;
								if (!oldOk) touchesWrong = true;
								const newC0 = curU8[S[ws0[k]]];
								const newC1 = curU8[S[ws1[k]]];
								const newOk = swapped ? newC0 === t1 && newC1 === t0 : newC0 === t0 && newC1 === t1;
								if (newOk !== oldOk) {
									delta += newOk ? 1 : -1;
									if (newOk) fixedOne = true;
								}
							}
							if ((pass.requireFixedOne ? fixedOne : touchesWrong) && wrongBefore - delta <= wrongBefore + pass.maxIncrease) {
								candBuf.set(curU8);
								for (let k = 0; k < 3; k++) {
									candBuf[S[wf0[k]]] = curU8[S[ws0[k]]];
									candBuf[S[wf1[k]]] = curU8[S[ws1[k]]];
								}
								const sig = wingStateSig(candBuf);
								if (!visited.has(sig)) {
									bestSeq = [
										...setup.moves,
										...comm.moves,
										...setup.undo
									];
									break fallbackLoop;
								}
							}
						}
					}
				}
			}
			if (!bestSeq) throw new Error("Unable to finish pairing 5x5 wing edges.");
			applySeqU8InPlace(curU8, scratchU8, bestSeq);
			visited.add(wingStateSig(curU8));
			allMoves.push(...bestSeq);
			wrongBefore = countUnsolved(curU8);
		}
		return {
			stickers: applySeq5x5(startStickers, allMoves),
			moves: allMoves
		};
	}
	function simplifyMoves5x5(moves) {
		const stack = [];
		for (const m of moves) {
			if (stack.length === 0) {
				stack.push(m);
				continue;
			}
			const prev = stack[stack.length - 1];
			const pSuf = prev.endsWith("'") ? 3 : prev.endsWith("2") ? 2 : 1;
			const pBase = pSuf !== 1 ? prev.slice(0, -1) : prev;
			const mSuf = m.endsWith("'") ? 3 : m.endsWith("2") ? 2 : 1;
			if (pBase === (mSuf !== 1 ? m.slice(0, -1) : m)) {
				stack.pop();
				const total = (pSuf + mSuf) % 4;
				if (total === 1) stack.push(pBase);
				else if (total === 2) stack.push(`${pBase}2`);
				else if (total === 3) stack.push(`${pBase}'`);
			} else stack.push(m);
		}
		return stack;
	}
	function extract3x3FaceletsFrom5x5(norm) {
		const indices3x3 = [
			0,
			2,
			4,
			10,
			12,
			14,
			20,
			22,
			24
		];
		let str = "";
		for (let f = 0; f < 6; f++) for (const off of indices3x3) str += norm[f * 25 + off];
		return str;
	}
	function solve5x5PhasedFromStickers(stickers) {
		const val = validate5x5State(stickers);
		if (!val.valid || !val.normalized) throw new Error(val.error ?? "Invalid 5x5 cube state.");
		if (isSolved5x5(stickers)) return {
			moves: [],
			phases: []
		};
		const phase1 = solveCenters5x5([...val.normalized]);
		const phase2 = solveWings5x5(phase1.stickers);
		const facelets3x3 = extract3x3FaceletsFrom5x5(phase2.stickers);
		const cube3 = import_cubejs.default.fromString(facelets3x3);
		const sol3Str = cube3.isSolved() ? "" : cube3.solve();
		const phase3Moves = sol3Str ? sol3Str.trim().split(/\s+/) : [];
		return buildPhasedSolution([
			{
				name: "Centers",
				moves: phase1.moves
			},
			{
				name: "Wing Edges",
				moves: phase2.moves
			},
			{
				name: "3x3 Finish",
				moves: phase3Moves
			}
		], simplifyMoves5x5);
	}
	// src/cube/cubeNxN.ts
	const OUTER_FACES = [
		"U",
		"R",
		"F",
		"D",
		"L",
		"B"
	];
	const ALL_OUTER_TURNS = [
		"U",
		"U'",
		"U2",
		"R",
		"R'",
		"R2",
		"F",
		"F'",
		"F2",
		"D",
		"D'",
		"D2",
		"L",
		"L'",
		"L2",
		"B",
		"B'",
		"B2"
	];
	const CORNER_COLORS$1 = [
		[
			"U",
			"R",
			"F"
		],
		[
			"U",
			"F",
			"L"
		],
		[
			"U",
			"L",
			"B"
		],
		[
			"U",
			"B",
			"R"
		],
		[
			"D",
			"F",
			"R"
		],
		[
			"D",
			"L",
			"F"
		],
		[
			"D",
			"B",
			"L"
		],
		[
			"D",
			"R",
			"B"
		]
	];
	const EDGE_COLORS = [
		["U", "R"],
		["U", "F"],
		["U", "L"],
		["U", "B"],
		["D", "R"],
		["D", "F"],
		["D", "L"],
		["D", "B"],
		["F", "R"],
		["F", "L"],
		["B", "L"],
		["B", "R"]
	];
	const FACE_TO_CODE = {
		U: 0,
		R: 1,
		F: 2,
		D: 3,
		L: 4,
		B: 5
	};
	function stickerIndexToCoord(n, idx) {
		const perFace = n * n;
		const faceIdx = Math.floor(idx / perFace);
		const local = idx % perFace;
		const row = Math.floor(local / n);
		const col = local % n;
		const half = (n - 1) / 2;
		switch (FACE_ORDER[faceIdx]) {
			case "U": return {
				x: col - half,
				y: half,
				z: row - half,
				nx: 0,
				ny: 1,
				nz: 0
			};
			case "D": return {
				x: col - half,
				y: -half,
				z: half - row,
				nx: 0,
				ny: -1,
				nz: 0
			};
			case "F": return {
				x: col - half,
				y: half - row,
				z: half,
				nx: 0,
				ny: 0,
				nz: 1
			};
			case "B": return {
				x: half - col,
				y: half - row,
				z: -half,
				nx: 0,
				ny: 0,
				nz: -1
			};
			case "R": return {
				x: half,
				y: half - row,
				z: half - col,
				nx: 1,
				ny: 0,
				nz: 0
			};
			case "L": return {
				x: -half,
				y: half - row,
				z: col - half,
				nx: -1,
				ny: 0,
				nz: 0
			};
		}
	}
	function coordToStickerIndex(n, c) {
		const half = (n - 1) / 2;
		let faceIdx = 0;
		let row = 0;
		let col = 0;
		if (c.ny === 1) {
			faceIdx = 0;
			row = Math.round(c.z + half);
			col = Math.round(c.x + half);
		} else if (c.nx === 1) {
			faceIdx = 1;
			row = Math.round(half - c.y);
			col = Math.round(half - c.z);
		} else if (c.nz === 1) {
			faceIdx = 2;
			row = Math.round(half - c.y);
			col = Math.round(c.x + half);
		} else if (c.ny === -1) {
			faceIdx = 3;
			row = Math.round(half - c.z);
			col = Math.round(c.x + half);
		} else if (c.nx === -1) {
			faceIdx = 4;
			row = Math.round(half - c.y);
			col = Math.round(c.z + half);
		} else {
			faceIdx = 5;
			row = Math.round(half - c.y);
			col = Math.round(half - c.x);
		}
		return faceIdx * n * n + row * n + col;
	}
	function buildLayerPermCW(n, allCoords, axis, coordVal, sign) {
		const total = 6 * n * n;
		const perm = Array.from({ length: total }, (_, i) => i);
		for (let i = 0; i < total; i++) {
			const c = allCoords[i];
			if (Math.abs(c[axis] - coordVal) > .01) continue;
			let rx = c.x, ry = c.y, rz = c.z;
			let rnx = c.nx, rny = c.ny, rnz = c.nz;
			if (axis === "y") {
				if (sign === 1) {
					[rx, rz] = [-c.z, c.x];
					[rnx, rnz] = [-c.nz, c.nx];
				} else {
					[rx, rz] = [c.z, -c.x];
					[rnx, rnz] = [c.nz, -c.nx];
				}
			} else if (axis === "x") {
				if (sign === 1) {
					[ry, rz] = [c.z, -c.y];
					[rny, rnz] = [c.nz, -c.ny];
				} else {
					[ry, rz] = [-c.z, c.y];
					[rny, rnz] = [-c.nz, c.ny];
				}
			} else if (sign === 1) {
				[rx, ry] = [c.y, -c.x];
				[rnx, rny] = [c.ny, -c.nx];
			} else {
				[rx, ry] = [-c.y, c.x];
				[rnx, rny] = [-c.ny, c.nx];
			}
			const dest = coordToStickerIndex(n, {
				x: rx,
				y: ry,
				z: rz,
				nx: rnx,
				ny: rny,
				nz: rnz
			});
			perm[dest] = i;
		}
		return perm;
	}
	function composePerm$1(a, b) {
		const out = new Array(a.length);
		for (let i = 0; i < a.length; i++) out[i] = a[b[i]];
		return out;
	}
	function applyPermStr(s, perm) {
		const out = new Array(s.length);
		for (let i = 0; i < s.length; i++) out[i] = s[perm[i]];
		return out;
	}
	function getMovePerm(engine, move) {
		const total = engine.total;
		const suf = move.endsWith("'") ? "'" : move.endsWith("2") ? "2" : "";
		const base = suf ? move.slice(0, -1) : move;
		const turns = suf === "2" ? 2 : suf === "'" ? 3 : 1;
		const layers = [];
		if (base === "M" || base === "E" || base === "S") {
			const p = engine.layerPerms[base];
			if (p) layers.push(p);
		} else if (base.endsWith("w")) {
			const depth = base.startsWith("3") ? 3 : 2;
			const f = base.startsWith("3") ? base[1] : base[0];
			for (let d = 0; d < depth; d++) {
				const p = engine.layerPerms[`${f}${d}`];
				if (p) layers.push(p);
			}
		} else if (base.startsWith("2") || base.startsWith("3")) {
			const d = Number(base[0]) - 1;
			const f = base[1];
			const p = engine.layerPerms[`${f}${d}`];
			if (p) layers.push(p);
		} else {
			const p = engine.layerPerms[`${base}0`];
			if (p) layers.push(p);
		}
		let cur = Array.from({ length: total }, (_, i) => i);
		for (let t = 0; t < turns; t++) for (const lp of layers) cur = composePerm$1(cur, lp);
		return cur;
	}
	function permParity$2(perm) {
		let swaps = 0;
		const vis = new Array(perm.length).fill(false);
		for (let i = 0; i < perm.length; i++) if (!vis[i]) {
			let len = 0;
			let j = i;
			while (!vis[j]) {
				vis[j] = true;
				j = perm[j];
				len++;
			}
			if (len > 1) swaps += len - 1;
		}
		return swaps % 2;
	}
	function invertNxNMove(m) {
		if (m.endsWith("2")) return m;
		if (m.endsWith("'")) return m.slice(0, -1);
		return `${m}'`;
	}
	function buildEngine(n) {
		const perFace = n * n;
		const total = 6 * perFace;
		const half = (n - 1) / 2;
		const allCoords = Array.from({ length: total }, (_, i) => stickerIndexToCoord(n, i));
		const layerPerms = {};
		const maxLayerDepth = Math.floor(n / 2);
		for (let d = 0; d < maxLayerDepth; d++) {
			const v = half - d;
			layerPerms[`U${d}`] = buildLayerPermCW(n, allCoords, "y", v, 1);
			layerPerms[`D${d}`] = buildLayerPermCW(n, allCoords, "y", -v, -1);
			layerPerms[`R${d}`] = buildLayerPermCW(n, allCoords, "x", v, 1);
			layerPerms[`L${d}`] = buildLayerPermCW(n, allCoords, "x", -v, -1);
			layerPerms[`F${d}`] = buildLayerPermCW(n, allCoords, "z", v, 1);
			layerPerms[`B${d}`] = buildLayerPermCW(n, allCoords, "z", -v, -1);
		}
		if (n % 2 === 1) {
			layerPerms.M = buildLayerPermCW(n, allCoords, "x", 0, -1);
			layerPerms.E = buildLayerPermCW(n, allCoords, "y", 0, -1);
			layerPerms.S = buildLayerPermCW(n, allCoords, "z", 0, 1);
		}
		const idxOf = (f, row, col) => FACE_ORDER.indexOf(f) * perFace + row * n + col;
		const last = n - 1;
		const mid = Math.floor(n / 2);
		const cornerFacelets = [
			[
				idxOf("U", last, last),
				idxOf("R", 0, 0),
				idxOf("F", 0, last)
			],
			[
				idxOf("U", last, 0),
				idxOf("F", 0, 0),
				idxOf("L", 0, last)
			],
			[
				idxOf("U", 0, 0),
				idxOf("L", 0, 0),
				idxOf("B", 0, last)
			],
			[
				idxOf("U", 0, last),
				idxOf("B", 0, 0),
				idxOf("R", 0, last)
			],
			[
				idxOf("D", 0, last),
				idxOf("F", last, last),
				idxOf("R", last, 0)
			],
			[
				idxOf("D", 0, 0),
				idxOf("L", last, last),
				idxOf("F", last, 0)
			],
			[
				idxOf("D", last, 0),
				idxOf("B", last, last),
				idxOf("L", last, 0)
			],
			[
				idxOf("D", last, last),
				idxOf("R", last, last),
				idxOf("B", last, 0)
			]
		];
		const midgeFacelets = n % 2 === 1 ? [
			[idxOf("U", mid, last), idxOf("R", 0, mid)],
			[idxOf("U", last, mid), idxOf("F", 0, mid)],
			[idxOf("U", mid, 0), idxOf("L", 0, mid)],
			[idxOf("U", 0, mid), idxOf("B", 0, mid)],
			[idxOf("D", mid, last), idxOf("R", last, mid)],
			[idxOf("D", 0, mid), idxOf("F", last, mid)],
			[idxOf("D", mid, 0), idxOf("L", last, mid)],
			[idxOf("D", last, mid), idxOf("B", last, mid)],
			[idxOf("F", mid, last), idxOf("R", mid, 0)],
			[idxOf("F", mid, 0), idxOf("L", mid, last)],
			[idxOf("B", mid, last), idxOf("L", mid, 0)],
			[idxOf("B", mid, 0), idxOf("R", mid, last)]
		] : null;
		const seedGenerators = [
			layerPerms.U0,
			layerPerms.R0,
			layerPerms.F0,
			layerPerms.D0,
			layerPerms.L0,
			layerPerms.B0
		];
		const edgeFacePairs = [
			["U", "R"],
			["U", "F"],
			["U", "L"],
			["U", "B"],
			["D", "R"],
			["D", "F"],
			["D", "L"],
			["D", "B"],
			["F", "R"],
			["F", "L"],
			["B", "L"],
			["B", "R"]
		];
		const faceOfSticker = (idx) => FACE_ORDER[Math.floor(idx / perFace)];
		const findEdgeIdx = (a, b) => {
			const fa = faceOfSticker(a);
			const fb = faceOfSticker(b);
			return edgeFacePairs.findIndex(([e0, e1]) => e0 === fa && e1 === fb || e0 === fb && e1 === fa);
		};
		const invertPerm = (p) => {
			const inv = new Array(p.length);
			for (let d = 0; d < p.length; d++) inv[p[d]] = d;
			return inv;
		};
		const fwdGens = seedGenerators.map(invertPerm);
		const depths = n === 4 ? [1] : [2, 1];
		const wingOrbits = depths.map((k) => {
			const rk = n - 1 - k;
			const seed = [idxOf("U", k, last), idxOf("R", 0, rk)];
			const visited = /* @__PURE__ */ new Map();
			const queue = [seed];
			visited.set(`${seed[0]}_${seed[1]}`, seed);
			const sliceIdx = k;
			const allGens = [
				...fwdGens,
				invertPerm(layerPerms[`U${sliceIdx}`]),
				invertPerm(layerPerms[`R${sliceIdx}`]),
				invertPerm(layerPerms[`F${sliceIdx}`])
			];
			while (queue.length > 0) {
				const [a, b] = queue.shift();
				for (const gen of allGens) {
					const na = gen[a];
					const nb = gen[b];
					const key = `${na}_${nb}`;
					if (!visited.has(key)) {
						const pair = [na, nb];
						visited.set(key, pair);
						queue.push(pair);
					}
				}
			}
			const byEdge = Array.from({ length: 12 }, () => []);
			for (const pair of visited.values()) {
				const ei = findEdgeIdx(pair[0], pair[1]);
				if (ei !== -1) byEdge[ei].push(pair);
			}
			const ordered = [];
			for (let e = 0; e < 12; e++) {
				const pairs = byEdge[e];
				if (pairs.length === 2 && faceOfSticker(pairs[0][0]) !== edgeFacePairs[e][0]) ordered.push(pairs[1], pairs[0]);
				else ordered.push(...pairs);
			}
			return ordered;
		});
		const fixedCenterLocal = n % 2 === 1 ? mid * n + mid : -1;
		const centerOffsets = [];
		for (let r = 1; r < n - 1; r++) for (let c = 1; c < n - 1; c++) {
			const off = r * n + c;
			if (off !== fixedCenterLocal) centerOffsets.push(off);
		}
		const centerOrbitOffsets = [];
		const centerOrbitOfOffset = /* @__PURE__ */ new Map();
		const visitedOff = /* @__PURE__ */ new Set();
		for (const off of centerOffsets) {
			if (visitedOff.has(off)) continue;
			const orbit = [];
			let r = Math.floor(off / n);
			let c = off % n;
			for (let k = 0; k < 4; k++) {
				const curOff = r * n + c;
				orbit.push(curOff);
				visitedOff.add(curOff);
				const nr = c;
				const nc = n - 1 - r;
				r = nr;
				c = nc;
			}
			const oid = centerOrbitOffsets.length;
			centerOrbitOffsets.push(orbit);
			for (const o of orbit) centerOrbitOfOffset.set(o, oid);
		}
		const isCenterOffset = new Uint8Array(perFace);
		for (const off of centerOffsets) isCenterOffset[off] = 1;
		const sliceBases = [];
		for (let sliceIdx = 2; sliceIdx <= maxLayerDepth; sliceIdx++) for (const f of OUTER_FACES) sliceBases.push(`${sliceIdx}${f}`);
		if (n % 2 === 1) sliceBases.push("M", "E", "S");
		const sliceMoves = [];
		for (const b of sliceBases) sliceMoves.push(b, `${b}'`, `${b}2`);
		const movePermI16 = /* @__PURE__ */ new Map();
		const getCachedPermI16 = (m) => {
			let p = movePermI16.get(m);
			if (!p) {
				p = Int16Array.from(getMovePerm({
					n,
					total,
					perFace,
					layerPerms
				}, m));
				movePermI16.set(m, p);
			}
			return p;
		};
		const applyPermI16InPlace = (src, perm, dst) => {
			for (let i = 0; i < total; i++) dst[i] = src[perm[i]];
		};
		const axisOf = (token) => {
			const ch = token.startsWith("2") || token.startsWith("3") ? token[1] : token[0];
			if (ch === "U" || ch === "D" || ch === "E") return "y";
			if (ch === "R" || ch === "L" || ch === "M") return "x";
			return "z";
		};
		const sliceDepthKey = (token) => {
			const suf = token.endsWith("'") || token.endsWith("2") ? token.slice(0, -1) : token;
			if (suf === "M" || suf === "E" || suf === "S") return suf;
			return `${suf[0]}${axisOf(suf)}`;
		};
		const bufA = new Int16Array(total);
		const bufB = new Int16Array(total);
		const centerComms = [];
		const seenCenterSig = /* @__PURE__ */ new Set();
		for (const s1 of sliceMoves) {
			const ax1 = axisOf(s1);
			const s1Inv = invertNxNMove(s1);
			const pS1 = getCachedPermI16(s1);
			const pS1Inv = getCachedPermI16(s1Inv);
			const dk1 = sliceDepthKey(s1);
			for (const f of ALL_OUTER_TURNS) {
				const axF = axisOf(f);
				if (ax1 === axF) continue;
				const fInv = invertNxNMove(f);
				const pF = getCachedPermI16(f);
				const pFInv = getCachedPermI16(fInv);
				for (const s2 of sliceMoves) {
					if (axisOf(s2) === axF) continue;
					if (dk1 === sliceDepthKey(s2) && (s1 === s2 || s1 === invertNxNMove(s2))) continue;
					const s2Inv = invertNxNMove(s2);
					const pS2 = getCachedPermI16(s2);
					const pS2Inv = getCachedPermI16(s2Inv);
					for (let i = 0; i < total; i++) bufA[i] = i;
					applyPermI16InPlace(bufA, pS1, bufB);
					applyPermI16InPlace(bufB, pF, bufA);
					applyPermI16InPlace(bufA, pS2, bufB);
					applyPermI16InPlace(bufB, pFInv, bufA);
					applyPermI16InPlace(bufA, pS1Inv, bufB);
					applyPermI16InPlace(bufB, pF, bufA);
					applyPermI16InPlace(bufA, pS2Inv, bufB);
					applyPermI16InPlace(bufB, pFInv, bufA);
					const changedIdxArr = [];
					const changedSrcArr = [];
					let nonCenter = false;
					let touchedFacesMask = 0;
					for (let i = 0; i < total; i++) {
						const src = bufA[i];
						if (src !== i) {
							if (isCenterOffset[i % perFace]) {
								changedIdxArr.push(i);
								changedSrcArr.push(src);
								touchedFacesMask |= 1 << (i / perFace | 0);
							} else {
								nonCenter = true;
								break;
							}
						}
					}
					if (!nonCenter && changedIdxArr.length === 3) {
						const sig = `${changedIdxArr[0]}:${changedSrcArr[0]},${changedIdxArr[1]}:${changedSrcArr[1]},${changedIdxArr[2]}:${changedSrcArr[2]}`;
						if (!seenCenterSig.has(sig)) {
							seenCenterSig.add(sig);
							centerComms.push({
								moves: [
									s1,
									f,
									s2,
									fInv,
									s1Inv,
									f,
									s2Inv,
									fInv
								],
								perm: Int16Array.from(bufA),
								touchedFacesMask,
								changedIdx: Int16Array.from(changedIdxArr),
								changedSrc: Int16Array.from(changedSrcArr)
							});
						}
					}
				}
			}
		}
		const wingStickerToIdx = wingOrbits.map((wingList) => {
			const arr = new Int8Array(total).fill(-1);
			for (let w = 0; w < 24; w++) {
				arr[wingList[w][0]] = w;
				arr[wingList[w][1]] = w;
			}
			return arr;
		});
		const wingStickerSide = wingOrbits.map((wingList) => {
			const arr = new Int8Array(total).fill(-1);
			for (let w = 0; w < 24; w++) {
				arr[wingList[w][0]] = 0;
				arr[wingList[w][1]] = 1;
			}
			return arr;
		});
		const wingCommsByOrbit = depths.map((depth, orbitIdx) => {
			const sliceNum = depth + 1;
			const sMoves = [];
			for (const f of OUTER_FACES) {
				const b = `${sliceNum}${f}`;
				sMoves.push(b, `${b}'`, `${b}2`);
			}
			const wingList = wingOrbits[orbitIdx];
			const comms = [];
			const seen = /* @__PURE__ */ new Set();
			for (const s1 of sMoves) {
				const s1Inv = invertNxNMove(s1);
				const pS1 = getCachedPermI16(s1);
				const pS1Inv = getCachedPermI16(s1Inv);
				for (const f1 of ALL_OUTER_TURNS) {
					const f1Inv = invertNxNMove(f1);
					const pF1 = getCachedPermI16(f1);
					const pF1Inv = getCachedPermI16(f1Inv);
					for (const f2 of ALL_OUTER_TURNS) {
						if (f1[0] === f2[0]) continue;
						const f2Inv = invertNxNMove(f2);
						const pF2 = getCachedPermI16(f2);
						const pF2Inv = getCachedPermI16(f2Inv);
						for (let i = 0; i < total; i++) bufA[i] = i;
						applyPermI16InPlace(bufA, pS1, bufB);
						applyPermI16InPlace(bufB, pF1, bufA);
						applyPermI16InPlace(bufA, pF2, bufB);
						applyPermI16InPlace(bufB, pF1Inv, bufA);
						applyPermI16InPlace(bufA, pS1Inv, bufB);
						applyPermI16InPlace(bufB, pF1, bufA);
						applyPermI16InPlace(bufA, pF2Inv, bufB);
						applyPermI16InPlace(bufB, pF1Inv, bufA);
						let nonWing = false;
						const changed = [];
						for (let i = 0; i < total; i++) if (bufA[i] !== i) {
							if (isCenterOffset[i % perFace]) {
								nonWing = true;
								break;
							}
							changed.push(i);
						}
						if (!nonWing && changed.length === 6) {
							const wings = [];
							for (let w = 0; w < 24; w++) {
								const [a, b] = wingList[w];
								if (bufA[a] !== a || bufA[b] !== b) wings.push(w);
							}
							if (wings.length === 3) {
								const sig = changed.map((idx) => `${idx}:${bufA[idx]}`).join(",");
								if (!seen.has(sig)) {
									seen.add(sig);
									const f0s = [
										wingList[wings[0]][0],
										wingList[wings[1]][0],
										wingList[wings[2]][0]
									];
									const f1s = [
										wingList[wings[0]][1],
										wingList[wings[1]][1],
										wingList[wings[2]][1]
									];
									comms.push({
										moves: [
											s1,
											f1,
											f2,
											f1Inv,
											s1Inv,
											f1,
											f2Inv,
											f1Inv
										],
										wingF0: Int16Array.from(f0s),
										wingF1: Int16Array.from(f1s),
										wingSrc0: Int16Array.from(f0s.map((idx) => bufA[idx])),
										wingSrc1: Int16Array.from(f1s.map((idx) => bufA[idx]))
									});
								}
							}
						}
					}
				}
			}
			return comms;
		});
		const shortCenterMacros = [];
		const seenShort = /* @__PURE__ */ new Set();
		const axisOfShort = (token) => {
			let ch = token[0];
			if (ch === "2" || ch === "3") ch = token[1];
			if (ch === "U" || ch === "D" || ch === "E") return "y";
			if (ch === "R" || ch === "L" || ch === "M") return "x";
			return "z";
		};
		const addShortMacro = (moves) => {
			for (let i = 0; i < total; i++) bufA[i] = i;
			for (const m of moves) {
				applyPermI16InPlace(bufA, getCachedPermI16(m), bufB);
				bufA.set(bufB);
			}
			if (n % 2 === 1) {
				const midOff = mid * n + mid;
				for (let f = 0; f < 6; f++) {
					const midIdx = f * perFace + midOff;
					if (bufA[midIdx] !== midIdx) return;
				}
			}
			let touchedFacesMask = 0;
			const changedIdxArr = [];
			const changedSrcArr = [];
			const sigParts = [];
			for (let f = 0; f < 6; f++) {
				let broken = false;
				for (const off of centerOffsets) {
					const idx = f * perFace + off;
					const src = bufA[idx];
					if ((src / perFace | 0) !== f) broken = true;
					if (src !== idx) {
						changedIdxArr.push(idx);
						changedSrcArr.push(src);
						sigParts.push(`${idx}:${src}`);
					}
				}
				if (broken) touchedFacesMask |= 1 << f;
			}
			if (sigParts.length === 0) return;
			const sig = sigParts.join(",");
			if (seenShort.has(sig)) return;
			seenShort.add(sig);
			shortCenterMacros.push({
				moves,
				perm: Int16Array.from(bufA),
				touchedFacesMask,
				changedIdx: Int16Array.from(changedIdxArr),
				changedSrc: Int16Array.from(changedSrcArr)
			});
		};
		const wideBases = [];
		for (const f of OUTER_FACES) {
			wideBases.push(`${f}w`);
			if (n >= 6) wideBases.push(`3${f}w`);
		}
		const wideMoves = [];
		for (const wb of wideBases) wideMoves.push(wb, `${wb}'`, `${wb}2`);
		const nonFixedSliceMoves = sliceMoves.filter((s) => s[0] !== "M" && s[0] !== "E" && s[0] !== "S");
		for (const s of nonFixedSliceMoves) addShortMacro([s]);
		for (const w of wideMoves) addShortMacro([w]);
		const allCenterTriggers = [...sliceMoves, ...wideMoves];
		for (const s of allCenterTriggers) {
			const sAx = axisOfShort(s);
			const sInv = invertNxNMove(s);
			for (const f of ALL_OUTER_TURNS) {
				if (axisOfShort(f) === sAx) continue;
				addShortMacro([
					s,
					f,
					sInv
				]);
			}
		}
		shortCenterMacros.sort((a, b) => a.moves.length - b.moves.length);
		const makeSetup = (moves, tier) => {
			const undo = [...moves].reverse().map(invertNxNMove);
			let facesMask = 0;
			for (const m of moves) facesMask |= 1 << FACE_TO_CODE[m[0]];
			let cur = new Int16Array(total);
			let nxt = new Int16Array(total);
			for (let i = 0; i < total; i++) cur[i] = i;
			for (const m of moves) {
				applyPermI16InPlace(cur, getCachedPermI16(m), nxt);
				const tmp = cur;
				cur = nxt;
				nxt = tmp;
			}
			return {
				moves,
				undo,
				len: moves.length,
				tier,
				facesMask,
				setupPerm: cur
			};
		};
		const tier0 = [makeSetup([], 0)];
		const tier1 = ALL_OUTER_TURNS.map((m) => makeSetup([m], 1));
		const tier2 = [];
		for (const m1 of ALL_OUTER_TURNS) for (const m2 of ALL_OUTER_TURNS) if (m1[0] !== m2[0]) tier2.push(makeSetup([m1, m2], 2));
		return {
			n,
			total,
			perFace,
			layerPerms,
			movePermI16,
			cornerFacelets,
			midgeFacelets,
			wingOrbits,
			wingStickerToIdx,
			wingStickerSide,
			centerOffsets,
			centerOrbitOfOffset,
			centerOrbitOffsets,
			shortCenterMacros,
			centerComms,
			wingCommsByOrbit,
			setupTiers: [
				tier0,
				tier1,
				tier2
			]
		};
	}
	const engineCache = /* @__PURE__ */ new Map();
	function getEngine(n) {
		let e = engineCache.get(n);
		if (!e) {
			e = buildEngine(n);
			engineCache.set(n, e);
		}
		return e;
	}
	function applySeqNxN(engine, s, seq) {
		let cur = s;
		for (const m of seq) cur = applyPermStr(cur, getMovePerm(engine, m));
		return cur;
	}
	function isSolvedNxN(n, stickers) {
		const perFace = n * n;
		if (n % 2 === 1) {
			const midOff = Math.floor(n / 2) * n + Math.floor(n / 2);
			for (let f = 0; f < 6; f++) {
				const center = stickers[f * perFace + midOff];
				if (center === "X") return false;
				for (let i = 0; i < perFace; i++) if (stickers[f * perFace + i] !== center) return false;
			}
			return true;
		}
		for (let f = 0; f < 6; f++) {
			const c0 = stickers[f * perFace];
			if (c0 === "X") return false;
			for (let i = 1; i < perFace; i++) if (stickers[f * perFace + i] !== c0) return false;
		}
		return true;
	}
	const ROTATIONS_24 = (() => {
		const res = [];
		const rotY = (m) => ({
			U: m.U,
			D: m.D,
			F: m.R,
			R: m.B,
			B: m.L,
			L: m.F
		});
		const rotX = (m) => ({
			U: m.F,
			F: m.D,
			D: m.B,
			B: m.U,
			R: m.R,
			L: m.L
		});
		const rotZ = (m) => ({
			U: m.L,
			L: m.D,
			D: m.R,
			R: m.U,
			F: m.F,
			B: m.B
		});
		let base = {
			U: "U",
			R: "R",
			F: "F",
			D: "D",
			L: "L",
			B: "B"
		};
		const bases = [
			base,
			rotX(base),
			rotX(rotX(base)),
			rotX(rotX(rotX(base))),
			rotZ(base),
			rotZ(rotZ(rotZ(base)))
		];
		for (const b of bases) {
			let cur = b;
			for (let k = 0; k < 4; k++) {
				res.push(cur);
				cur = rotY(cur);
			}
		}
		return res;
	})();
	function validateNxNState(n, stickers) {
		const engine = getEngine(n);
		const blanks = stickers.filter((c) => c === "X").length;
		if (blanks > 0) return {
			valid: false,
			error: `${blanks} sticker(s) are still uncolored. Please fill all ${engine.total} stickers on the ${n}x${n} cube.`
		};
		const counts = {
			U: 0,
			R: 0,
			F: 0,
			D: 0,
			L: 0,
			B: 0
		};
		for (const c of stickers) if (c !== "X") counts[c]++;
		for (const f of FACE_ORDER) if (counts[f] !== engine.perFace) return {
			valid: false,
			error: `${COLOR_PALETTE[f].nameVi} currently has ${counts[f]} stickers (each color must have exactly ${engine.perFace}).`
		};
		let norm;
		if (n % 2 === 1) {
			const midOff = Math.floor(n / 2) * n + Math.floor(n / 2);
			const centerColors = FACE_ORDER.map((_, f) => stickers[f * engine.perFace + midOff]);
			if (new Set(centerColors).size !== 6) return {
				valid: false,
				error: `All 6 fixed center stickers on the ${n}x${n} cube must have 6 distinct colors.`
			};
			const mapColor = {};
			FACE_ORDER.forEach((f, idx) => {
				mapColor[centerColors[idx]] = f;
			});
			norm = stickers.map((c) => mapColor[c]);
		} else {
			const rawC = stickers;
			let matchedMap = null;
			for (const rot of ROTATIONS_24) {
				const testNorm = rawC.map((c) => {
					for (const k of FACE_ORDER) if (rot[k] === c) return k;
					return c;
				});
				const f = engine.cornerFacelets[0];
				const cols = [
					testNorm[f[0]],
					testNorm[f[1]],
					testNorm[f[2]]
				];
				const uOrD = cols.findIndex((c) => c === "U" || c === "D");
				if (uOrD !== -1) {
					const c0 = cols[uOrD];
					const c1 = cols[(uOrD + 1) % 3];
					const c2 = cols[(uOrD + 2) % 3];
					if (CORNER_COLORS$1.some((cc) => cc[0] === c0 && cc[1] === c1 && cc[2] === c2)) {
						matchedMap = {};
						for (const k of FACE_ORDER) matchedMap[rot[k]] = k;
						break;
					}
				}
			}
			if (!matchedMap) return {
				valid: false,
				error: `The corner colors on the ${n}x${n} cube do not match the standard Rubik's color scheme.`
			};
			norm = rawC.map((c) => matchedMap[c]);
		}
		for (let oid = 0; oid < engine.centerOrbitOffsets.length; oid++) {
			const offsets = engine.centerOrbitOffsets[oid];
			const orbitCounts = {
				U: 0,
				R: 0,
				F: 0,
				D: 0,
				L: 0,
				B: 0
			};
			for (let f = 0; f < 6; f++) for (const off of offsets) orbitCounts[norm[f * engine.perFace + off]]++;
			for (const f of FACE_ORDER) if (orbitCounts[f] !== 4) return {
				valid: false,
				error: `Center orbit #${oid + 1} for ${COLOR_PALETTE[f].nameVi} has ${orbitCounts[f]} stickers (must be 4 per color).`
			};
		}
		const cp = new Array(8);
		const co = new Array(8);
		const seenC = /* @__PURE__ */ new Set();
		for (let i = 0; i < 8; i++) {
			const f = engine.cornerFacelets[i];
			let ori = -1;
			for (let o = 0; o < 3; o++) if (norm[f[o]] === "U" || norm[f[o]] === "D") {
				ori = o;
				break;
			}
			if (ori === -1) return {
				valid: false,
				error: "Invalid corner piece detected (missing White/Yellow sticker)."
			};
			const c0 = norm[f[ori]];
			const c1 = norm[f[(ori + 1) % 3]];
			const c2 = norm[f[(ori + 2) % 3]];
			let match = -1;
			for (let j = 0; j < 8; j++) if (CORNER_COLORS$1[j][0] === c0 && CORNER_COLORS$1[j][1] === c1 && CORNER_COLORS$1[j][2] === c2) {
				match = j;
				break;
			}
			if (match === -1 || seenC.has(match)) return {
				valid: false,
				error: `The 8 corner pieces contain duplicates or invalid colors for a standard ${n}x${n} cube.`
			};
			seenC.add(match);
			cp[i] = match;
			co[i] = ori;
		}
		if (co.reduce((a, b) => a + b, 0) % 3 !== 0) return {
			valid: false,
			error: "Corner twist parity error: A corner is twisted in an unsolvable orientation."
		};
		if (engine.midgeFacelets) {
			const ep = new Array(12);
			const eo = new Array(12);
			const seenE = /* @__PURE__ */ new Set();
			for (let i = 0; i < 12; i++) {
				const [f0, f1] = engine.midgeFacelets[i];
				const c0 = norm[f0];
				const c1 = norm[f1];
				let match = -1;
				let ori = 0;
				for (let j = 0; j < 12; j++) {
					if (EDGE_COLORS[j][0] === c0 && EDGE_COLORS[j][1] === c1) {
						match = j;
						ori = 0;
						break;
					}
					if (EDGE_COLORS[j][0] === c1 && EDGE_COLORS[j][1] === c0) {
						match = j;
						ori = 1;
						break;
					}
				}
				if (match === -1 || seenE.has(match)) return {
					valid: false,
					error: "Duplicate or invalid middle edge (midge) piece detected."
				};
				seenE.add(match);
				ep[i] = match;
				eo[i] = ori;
			}
			if (eo.reduce((a, b) => a + b, 0) % 2 !== 0) return {
				valid: false,
				error: "Midge flip error: A middle edge piece is flipped."
			};
			if (permParity$2(cp) !== permParity$2(ep)) return {
				valid: false,
				error: "Corner-midge parity error: Cannot be solved without physical reassembly."
			};
		}
		const validWingKeys = /* @__PURE__ */ new Set();
		for (const [a, b] of EDGE_COLORS) {
			validWingKeys.add(`${a}${b}`);
			validWingKeys.add(`${b}${a}`);
		}
		for (let o = 0; o < engine.wingOrbits.length; o++) {
			const seenW = /* @__PURE__ */ new Set();
			for (let i = 0; i < 24; i++) {
				const [f0, f1] = engine.wingOrbits[o][i];
				const key = `${norm[f0]}${norm[f1]}`;
				if (!validWingKeys.has(key) || seenW.has(key)) return {
					valid: false,
					error: `Wing orbit #${o + 1} has duplicate or invalid edge color pairs.`
				};
				seenW.add(key);
			}
		}
		return {
			valid: true,
			normalized: norm
		};
	}
	function getEngineMovePermI16(engine, m) {
		let p = engine.movePermI16.get(m);
		if (!p) {
			p = Int16Array.from(getMovePerm(engine, m));
			engine.movePermI16.set(m, p);
		}
		return p;
	}
	function stickersToU8NxN(total, s) {
		const out = new Uint8Array(total);
		for (let i = 0; i < total; i++) out[i] = FACE_TO_CODE[s[i]];
		return out;
	}
	function applySeqU8NxNInPlace(engine, cur, scratch, seq) {
		const total = engine.total;
		for (let k = 0; k < seq.length; k++) {
			const mp = getEngineMovePermI16(engine, seq[k]);
			for (let i = 0; i < total; i++) scratch[i] = cur[mp[i]];
			cur.set(scratch);
		}
	}
	function solveCentersNxN(engine, startStickers) {
		const curU8 = stickersToU8NxN(engine.total, startStickers);
		const scratchU8 = new Uint8Array(engine.total);
		const allMoves = [];
		const solveFaceOrder = [
			"U",
			"D",
			"F",
			"B",
			"L"
		];
		const perFace = engine.perFace;
		let solvedMask = 0;
		for (const targetFace of solveFaceOrder) {
			const faceIdx = FACE_TO_CODE[targetFace];
			const faceBit = 1 << faceIdx;
			const faceStart = faceIdx * perFace;
			const faceEnd = faceStart + perFace;
			const targetSlots = engine.centerOffsets.map((o) => faceStart + o);
			const numSlots = targetSlots.length;
			const eligibleShorts = engine.shortCenterMacros.filter((m) => (m.touchedFacesMask & solvedMask) === 0);
			const eligibleComms = engine.centerComms.filter((comm) => (comm.touchedFacesMask & faceBit) !== 0 && (comm.touchedFacesMask & solvedMask) === 0);
			const setups0 = engine.setupTiers[0];
			const setups1 = engine.setupTiers[1].filter((s) => (s.facesMask & solvedMask) === 0);
			const shortSetupTiers = [setups0, setups1];
			const commSetupTiers = [
				setups0,
				setups1,
				engine.setupTiers[2].filter((s) => (s.facesMask & solvedMask) === 0)
			];
			const countWrong = () => {
				let w = 0;
				for (let i = 0; i < numSlots; i++) if (curU8[targetSlots[i]] !== faceIdx) w++;
				return w;
			};
			let wrongBefore = countWrong();
			let safety = 0;
			while (wrongBefore > 0 && safety++ < 140) {
				let bestMoves = null;
				let bestScore = -1;
				for (let tierIdx = 0; tierIdx < 2; tierIdx++) {
					const setups = shortSetupTiers[tierIdx];
					for (let si = 0; si < setups.length; si++) {
						const setup = setups[si];
						const S = setup.setupPerm;
						const baseLen = setup.len << 1;
						for (let mi = 0; mi < eligibleShorts.length; mi++) {
							const macro = eligibleShorts[mi];
							const mLen = macro.moves.length;
							if (tierIdx === 1 && mLen === 3 && bestScore >= 600) break;
							const cIdx = macro.changedIdx;
							const cSrc = macro.changedSrc;
							let delta = 0;
							for (let k = 0; k < cIdx.length; k++) {
								const idx = cIdx[k];
								if (idx >= faceStart && idx < faceEnd) {
									const oldW = curU8[S[idx]] !== faceIdx ? 1 : 0;
									const newW = curU8[S[cSrc[k]]] !== faceIdx ? 1 : 0;
									delta += oldW - newW;
								}
							}
							if (delta > 0) {
								const wrongAfter = wrongBefore - delta;
								const score = delta * 1e3 / (baseLen + mLen) + (wrongAfter === 0 ? 500 : 0);
								if (score > bestScore) {
									bestScore = score;
									bestMoves = [
										...setup.moves,
										...macro.moves,
										...setup.undo
									];
								}
							}
						}
						if (bestMoves && bestScore >= 900) break;
					}
					if (bestMoves && bestScore >= 900) break;
				}
				if (!bestMoves || bestScore < 240) outerSearch: for (let tierIdx = 0; tierIdx < commSetupTiers.length; tierIdx++) {
					const setups = commSetupTiers[tierIdx];
					for (let si = 0; si < setups.length; si++) {
						const setup = setups[si];
						const S = setup.setupPerm;
						const totalLen = (setup.len << 1) + 8;
						for (let ci = 0; ci < eligibleComms.length; ci++) {
							const comm = eligibleComms[ci];
							const cIdx = comm.changedIdx;
							const cSrc = comm.changedSrc;
							let delta = 0;
							for (let k = 0; k < 3; k++) {
								const idx = cIdx[k];
								if (idx >= faceStart && idx < faceEnd) {
									const oldW = curU8[S[idx]] !== faceIdx ? 1 : 0;
									const newW = curU8[S[cSrc[k]]] !== faceIdx ? 1 : 0;
									delta += oldW - newW;
								}
							}
							if (delta > 0) {
								const wrongAfter = wrongBefore - delta;
								const score = delta * 1e3 / totalLen + (wrongAfter === 0 ? 500 : 0);
								if (score > bestScore) {
									bestScore = score;
									bestMoves = [
										...setup.moves,
										...comm.moves,
										...setup.undo
									];
									if (wrongAfter === 0 || tierIdx === 2 && delta >= 2) break outerSearch;
								}
							}
						}
					}
					if (bestMoves && bestScore >= 240) break;
				}
				if (!bestMoves) throw new Error(`Unable to complete center face ${targetFace} on the ${engine.n}x${engine.n} cube.`);
				applySeqU8NxNInPlace(engine, curU8, scratchU8, bestMoves);
				allMoves.push(...bestMoves);
				wrongBefore = countWrong();
			}
			if (wrongBefore > 0) throw new Error(`Step limit exceeded while solving center face ${targetFace}.`);
			solvedMask |= faceBit;
		}
		return {
			stickers: applySeqNxN(engine, startStickers, allMoves),
			moves: allMoves
		};
	}
	function buildParitySeqForSlice(sliceNum) {
		const s = `${sliceNum}`;
		return [
			`${s}R2`,
			"B2",
			"U2",
			`${s}L`,
			"U2",
			`${s}R'`,
			"U2",
			`${s}R`,
			"U2",
			"F2",
			`${s}R`,
			"F2",
			`${s}L'`,
			"B2",
			`${s}R2`
		];
	}
	function getWingTargetsFromReference(wingList, refFacelets, s) {
		const targets = [];
		for (let w = 0; w < 24; w++) {
			const [r0, r1] = refFacelets[Math.floor(w / 2)];
			if (w % 2 === 0) targets.push([s[r0], s[r1]]);
			else targets.push([s[r1], s[r0]]);
		}
		return targets;
	}
	function chooseEvenCubeInnerTargets(wingList, s) {
		const usedEdgeIdx = /* @__PURE__ */ new Set();
		const edgeIdxOfPair = /* @__PURE__ */ new Map();
		EDGE_COLORS.forEach(([a, b], i) => {
			edgeIdxOfPair.set(`${a}${b}`, i);
			edgeIdxOfPair.set(`${b}${a}`, i);
		});
		const assignedEdge = new Array(12).fill(-1);
		const assignedDir = new Array(12).fill(0);
		const lockedPairSlots = /* @__PURE__ */ new Set();
		for (let e = 0; e < 12; e++) {
			const [f0, f1] = wingList[2 * e];
			const [g0, g1] = wingList[2 * e + 1];
			if (s[f0] === s[g1] && s[f1] === s[g0]) {
				const ei = edgeIdxOfPair.get(`${s[f0]}${s[f1]}`);
				if (ei !== void 0 && !usedEdgeIdx.has(ei)) {
					assignedEdge[e] = ei;
					assignedDir[e] = s[f0] === EDGE_COLORS[ei][0] ? 0 : 1;
					usedEdgeIdx.add(ei);
					lockedPairSlots.add(e);
				}
			}
		}
		for (let e = 0; e < 12; e++) {
			if (assignedEdge[e] !== -1) continue;
			const [f0, f1] = wingList[2 * e];
			const [g0, g1] = wingList[2 * e + 1];
			const ei0 = edgeIdxOfPair.get(`${s[f0]}${s[f1]}`);
			if (ei0 !== void 0 && !usedEdgeIdx.has(ei0)) {
				assignedEdge[e] = ei0;
				assignedDir[e] = s[f0] === EDGE_COLORS[ei0][0] ? 0 : 1;
				usedEdgeIdx.add(ei0);
				continue;
			}
			const ei1 = edgeIdxOfPair.get(`${s[g0]}${s[g1]}`);
			if (ei1 !== void 0 && !usedEdgeIdx.has(ei1)) {
				assignedEdge[e] = ei1;
				assignedDir[e] = s[g1] === EDGE_COLORS[ei1][0] ? 0 : 1;
				usedEdgeIdx.add(ei1);
			}
		}
		for (let e = 0; e < 12; e++) {
			if (assignedEdge[e] !== -1) continue;
			for (let ei = 0; ei < 12; ei++) if (!usedEdgeIdx.has(ei)) {
				assignedEdge[e] = ei;
				usedEdgeIdx.add(ei);
				break;
			}
		}
		const buildTargets = () => {
			const targets = [];
			for (let e = 0; e < 12; e++) {
				const [a, b] = EDGE_COLORS[assignedEdge[e]];
				if (assignedDir[e] === 0) targets.push([a, b], [b, a]);
				else targets.push([b, a], [a, b]);
			}
			return targets;
		};
		let targets = buildTargets();
		const map = /* @__PURE__ */ new Map();
		targets.forEach(([a, b], w) => map.set(`${a}${b}`, w));
		if (permParity$2(wingList.map(([f0, f1]) => map.get(`${s[f0]}${s[f1]}`) ?? 0)) === 1) {
			let flipSlot = -1;
			for (let e = 11; e >= 0; e--) if (!lockedPairSlots.has(e)) {
				flipSlot = e;
				break;
			}
			if (flipSlot === -1) flipSlot = 0;
			assignedDir[flipSlot] ^= 1;
			targets = buildTargets();
		}
		return targets;
	}
	function solveWingOrbit(engine, startStickers, orbitIdx, sliceNum, fixedTargets) {
		const curU8 = stickersToU8NxN(engine.total, startStickers);
		const scratchU8 = new Uint8Array(engine.total);
		const candBuf = new Uint8Array(engine.total);
		const allMoves = [];
		const wingList = engine.wingOrbits[orbitIdx];
		const wingComms = engine.wingCommsByOrbit[orbitIdx];
		const sToW = engine.wingStickerToIdx[orbitIdx];
		const sSide = engine.wingStickerSide[orbitIdx];
		const setupTiers = engine.setupTiers;
		const wingF0 = Int16Array.from(wingList.map(([a]) => a));
		const wingF1 = Int16Array.from(wingList.map(([, b]) => b));
		const target0 = Uint8Array.from(fixedTargets.map(([a]) => FACE_TO_CODE[a]));
		const target1 = Uint8Array.from(fixedTargets.map(([, b]) => FACE_TO_CODE[b]));
		const countWrong = (s) => {
			let w = 0;
			for (let i = 0; i < 24; i++) if (s[wingF0[i]] !== target0[i] || s[wingF1[i]] !== target1[i]) w++;
			return w;
		};
		const wingSig = (s) => {
			let out = "";
			for (let w = 0; w < 24; w++) out += String.fromCharCode(48 + s[wingF0[w]], 48 + s[wingF1[w]]);
			return out;
		};
		const keyToSlot = (/* @__PURE__ */ new Int8Array(36)).fill(-1);
		for (let w = 0; w < 24; w++) keyToSlot[target0[w] * 6 + target1[w]] = w;
		const getParity = (s) => {
			const p = new Array(24);
			for (let w = 0; w < 24; w++) {
				const dest = keyToSlot[s[wingF0[w]] * 6 + s[wingF1[w]]];
				p[w] = dest >= 0 ? dest : 0;
			}
			return permParity$2(p);
		};
		if (getParity(curU8) === 1) {
			const paritySeq = buildParitySeqForSlice(sliceNum);
			let bestSeq = paritySeq;
			const tmp = new Uint8Array(engine.total);
			scratchU8.set(curU8);
			applySeqU8NxNInPlace(engine, scratchU8, tmp, paritySeq);
			let bestWrong = countWrong(scratchU8);
			for (const m of ALL_OUTER_TURNS) {
				const seq = [
					m,
					...paritySeq,
					invertNxNMove(m)
				];
				scratchU8.set(curU8);
				applySeqU8NxNInPlace(engine, scratchU8, tmp, seq);
				const w = countWrong(scratchU8);
				if (w < bestWrong) {
					bestWrong = w;
					bestSeq = seq;
				}
			}
			applySeqU8NxNInPlace(engine, curU8, tmp, bestSeq);
			allMoves.push(...bestSeq);
		}
		const visited = /* @__PURE__ */ new Set([wingSig(curU8)]);
		let wrongBefore = countWrong(curU8);
		let safety = 0;
		while (wrongBefore > 0 && safety++ < 140) {
			let bestSeq = null;
			let bestScore = -1;
			searchLoop: for (let tierIdx = 0; tierIdx < setupTiers.length; tierIdx++) {
				if (tierIdx === 2 && bestSeq) break;
				const setups = setupTiers[tierIdx];
				for (let si = 0; si < setups.length; si++) {
					const setup = setups[si];
					const S = setup.setupPerm;
					const totalLen = (setup.len << 1) + 8;
					for (let ci = 0; ci < wingComms.length; ci++) {
						const comm = wingComms[ci];
						const wf0 = comm.wingF0;
						const wf1 = comm.wingF1;
						const ws0 = comm.wingSrc0;
						const ws1 = comm.wingSrc1;
						let delta = 0;
						for (let k = 0; k < 3; k++) {
							const dstA = S[wf0[k]];
							const dstB = S[wf1[k]];
							const w = sToW[dstA];
							const t0 = target0[w];
							const t1 = target1[w];
							const swapped = sSide[dstA] === 1;
							const oldOk = swapped ? curU8[dstA] === t1 && curU8[dstB] === t0 : curU8[dstA] === t0 && curU8[dstB] === t1;
							const newC0 = curU8[S[ws0[k]]];
							const newC1 = curU8[S[ws1[k]]];
							const newOk = swapped ? newC0 === t1 && newC1 === t0 : newC0 === t0 && newC1 === t1;
							if (newOk !== oldOk) delta += newOk ? 1 : -1;
						}
						if (delta > 0) {
							const wAfter = wrongBefore - delta;
							const score = delta * 1e3 / totalLen + (wAfter === 0 ? 500 : 0);
							if (score > bestScore) {
								bestScore = score;
								bestSeq = [
									...setup.moves,
									...comm.moves,
									...setup.undo
								];
								if (wAfter === 0 || tierIdx <= 1 && delta >= 3) break searchLoop;
								if (tierIdx === 2 && delta >= 2) break searchLoop;
							}
						}
					}
				}
				if (bestSeq && tierIdx === 0 && bestScore >= 240) break;
			}
			if (!bestSeq) for (const pass of [
				{
					maxIncrease: 1,
					requireFixedOne: true
				},
				{
					maxIncrease: 2,
					requireFixedOne: true
				},
				{
					maxIncrease: 2,
					requireFixedOne: false
				}
			]) {
				if (bestSeq) break;
				fallbackLoop: for (let tierIdx = 0; tierIdx < setupTiers.length; tierIdx++) {
					const setups = setupTiers[tierIdx];
					for (let si = 0; si < setups.length; si++) {
						const setup = setups[si];
						const S = setup.setupPerm;
						for (let ci = 0; ci < wingComms.length; ci++) {
							const comm = wingComms[ci];
							const wf0 = comm.wingF0;
							const wf1 = comm.wingF1;
							const ws0 = comm.wingSrc0;
							const ws1 = comm.wingSrc1;
							let delta = 0;
							let fixedOne = false;
							let touchesWrong = false;
							for (let k = 0; k < 3; k++) {
								const dstA = S[wf0[k]];
								const dstB = S[wf1[k]];
								const w = sToW[dstA];
								const t0 = target0[w];
								const t1 = target1[w];
								const swapped = sSide[dstA] === 1;
								const oldOk = swapped ? curU8[dstA] === t1 && curU8[dstB] === t0 : curU8[dstA] === t0 && curU8[dstB] === t1;
								if (!oldOk) touchesWrong = true;
								const newC0 = curU8[S[ws0[k]]];
								const newC1 = curU8[S[ws1[k]]];
								const newOk = swapped ? newC0 === t1 && newC1 === t0 : newC0 === t0 && newC1 === t1;
								if (newOk !== oldOk) {
									delta += newOk ? 1 : -1;
									if (newOk) fixedOne = true;
								}
							}
							if ((pass.requireFixedOne ? fixedOne : touchesWrong) && wrongBefore - delta <= wrongBefore + pass.maxIncrease) {
								candBuf.set(curU8);
								for (let k = 0; k < 3; k++) {
									candBuf[S[wf0[k]]] = curU8[S[ws0[k]]];
									candBuf[S[wf1[k]]] = curU8[S[ws1[k]]];
								}
								const sig = wingSig(candBuf);
								if (!visited.has(sig)) {
									bestSeq = [
										...setup.moves,
										...comm.moves,
										...setup.undo
									];
									break fallbackLoop;
								}
							}
						}
					}
				}
			}
			if (!bestSeq) throw new Error(`Unable to finish pairing wing edges on the ${engine.n}x${engine.n} cube.`);
			applySeqU8NxNInPlace(engine, curU8, scratchU8, bestSeq);
			visited.add(wingSig(curU8));
			allMoves.push(...bestSeq);
			wrongBefore = countWrong(curU8);
		}
		return {
			stickers: applySeqNxN(engine, startStickers, allMoves),
			moves: allMoves
		};
	}
	function extract3x3FromReducedNxN(engine, s) {
		const n = engine.n;
		const last = n - 1;
		const edgeSample = Math.floor(n / 2) - 1;
		const sampleCoord = n % 2 === 1 ? Math.floor(n / 2) : edgeSample;
		const ctrSample = n % 2 === 1 ? Math.floor(n / 2) : 1;
		const gridIdx = (f, r, c) => f * engine.perFace + r * n + c;
		const rows = [
			0,
			sampleCoord,
			last
		];
		const cols = [
			0,
			sampleCoord,
			last
		];
		let str = "";
		for (let f = 0; f < 6; f++) for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) if (r === 1 && c === 1) str += s[gridIdx(f, ctrSample, ctrSample)];
		else str += s[gridIdx(f, rows[r], cols[c])];
		return str;
	}
	function buildCombinedOllParity(n) {
		if (n === 6) return [
			"3Rw2",
			"B2",
			"U2",
			"3Lw",
			"U2",
			"3Rw'",
			"U2",
			"3Rw",
			"U2",
			"F2",
			"3Rw",
			"F2",
			"3Lw'",
			"B2",
			"3Rw2"
		];
		return [
			"2R2",
			"B2",
			"U2",
			"2L",
			"U2",
			"2R'",
			"U2",
			"2R",
			"U2",
			"F2",
			"2R",
			"F2",
			"2L'",
			"B2",
			"2R2"
		];
	}
	function buildCombinedPllParity(n) {
		if (n === 4) return [
			"2R2",
			"U2",
			"2R2",
			"Uw2",
			"2R2",
			"Uw2"
		];
		return [
			"2R2",
			"3R2",
			"U2",
			"2R2",
			"3R2",
			"3Uw2",
			"2R2",
			"3R2",
			"3Uw2"
		];
	}
	function get3x3Parities(facelets3x3) {
		const s = facelets3x3.split("");
		const cf3 = [
			[
				8,
				9,
				20
			],
			[
				6,
				18,
				38
			],
			[
				0,
				36,
				47
			],
			[
				2,
				45,
				11
			],
			[
				29,
				26,
				15
			],
			[
				27,
				44,
				24
			],
			[
				33,
				53,
				42
			],
			[
				35,
				17,
				51
			]
		];
		const ef3 = [
			[5, 10],
			[7, 19],
			[3, 37],
			[1, 46],
			[32, 16],
			[28, 25],
			[30, 43],
			[34, 52],
			[23, 12],
			[21, 41],
			[50, 39],
			[48, 14]
		];
		const cp = new Array(8);
		for (let i = 0; i < 8; i++) {
			const f = cf3[i];
			const ori = [
				0,
				1,
				2
			].find((o) => s[f[o]] === "U" || s[f[o]] === "D");
			const c0 = s[f[ori]], c1 = s[f[(ori + 1) % 3]], c2 = s[f[(ori + 2) % 3]];
			cp[i] = CORNER_COLORS$1.findIndex((cc) => cc[0] === c0 && cc[1] === c1 && cc[2] === c2);
		}
		const ep = new Array(12);
		let flipSum = 0;
		for (let i = 0; i < 12; i++) {
			const [a, b] = ef3[i];
			let match = -1;
			for (let j = 0; j < 12; j++) {
				if (EDGE_COLORS[j][0] === s[a] && EDGE_COLORS[j][1] === s[b]) {
					match = j;
					break;
				}
				if (EDGE_COLORS[j][0] === s[b] && EDGE_COLORS[j][1] === s[a]) {
					match = j;
					flipSum++;
					break;
				}
			}
			ep[i] = match;
		}
		return {
			cornerParity: permParity$2(cp),
			edgeParity: permParity$2(ep),
			edgeFlipParity: flipSum % 2
		};
	}
	function simplifyMovesNxN(moves) {
		const stack = [];
		for (const m of moves) {
			if (stack.length === 0) {
				stack.push(m);
				continue;
			}
			const prev = stack[stack.length - 1];
			const pSuf = prev.endsWith("'") ? 3 : prev.endsWith("2") ? 2 : 1;
			const pBase = pSuf !== 1 ? prev.slice(0, -1) : prev;
			const mSuf = m.endsWith("'") ? 3 : m.endsWith("2") ? 2 : 1;
			if (pBase === (mSuf !== 1 ? m.slice(0, -1) : m)) {
				stack.pop();
				const total = (pSuf + mSuf) % 4;
				if (total === 1) stack.push(pBase);
				else if (total === 2) stack.push(`${pBase}2`);
				else if (total === 3) stack.push(`${pBase}'`);
			} else stack.push(m);
		}
		return stack;
	}
	function solveNxNPhasedFromStickers(n, stickers) {
		const val = validateNxNState(n, stickers);
		if (!val.valid || !val.normalized) throw new Error(val.error ?? `Invalid ${n}x${n} cube state.`);
		if (isSolvedNxN(n, stickers)) return {
			moves: [],
			phases: []
		};
		const engine = getEngine(n);
		let cur = [...val.normalized];
		const rawPhases = [];
		const phase1 = solveCentersNxN(engine, cur);
		cur = phase1.stickers;
		rawPhases.push({
			name: "Centers",
			moves: phase1.moves
		});
		if (n === 4) {
			const targets = chooseEvenCubeInnerTargets(engine.wingOrbits[0], cur);
			const phase2 = solveWingOrbit(engine, cur, 0, 2, targets);
			cur = phase2.stickers;
			rawPhases.push({
				name: "Edge Pairing",
				moves: phase2.moves
			});
		} else if (n === 6) {
			const innerTargets = chooseEvenCubeInnerTargets(engine.wingOrbits[0], cur);
			const p2a = solveWingOrbit(engine, cur, 0, 3, innerTargets);
			cur = p2a.stickers;
			rawPhases.push({
				name: "Inner Wings",
				moves: p2a.moves
			});
			const outerTargets = getWingTargetsFromReference(engine.wingOrbits[1], engine.wingOrbits[0].filter((_, i) => i % 2 === 0), cur);
			const p2b = solveWingOrbit(engine, cur, 1, 2, outerTargets);
			cur = p2b.stickers;
			rawPhases.push({
				name: "Outer Wings",
				moves: p2b.moves
			});
		} else {
			const midges = engine.midgeFacelets;
			const innerTargets = getWingTargetsFromReference(engine.wingOrbits[0], midges, cur);
			const p2a = solveWingOrbit(engine, cur, 0, 3, innerTargets);
			cur = p2a.stickers;
			rawPhases.push({
				name: "Inner Wings",
				moves: p2a.moves
			});
			const outerTargets = getWingTargetsFromReference(engine.wingOrbits[1], midges, cur);
			const p2b = solveWingOrbit(engine, cur, 1, 2, outerTargets);
			cur = p2b.stickers;
			rawPhases.push({
				name: "Outer Wings",
				moves: p2b.moves
			});
		}
		if (n % 2 === 0) {
			const parityMoves = [];
			let f3 = extract3x3FromReducedNxN(engine, cur);
			let par = get3x3Parities(f3);
			if (par.edgeFlipParity === 1) {
				const ollSeq = buildCombinedOllParity(n);
				cur = applySeqNxN(engine, cur, ollSeq);
				parityMoves.push(...ollSeq);
				f3 = extract3x3FromReducedNxN(engine, cur);
				par = get3x3Parities(f3);
			}
			if (par.cornerParity !== par.edgeParity) {
				const pllSeq = buildCombinedPllParity(n);
				cur = applySeqNxN(engine, cur, pllSeq);
				parityMoves.push(...pllSeq);
			}
			if (parityMoves.length > 0) rawPhases.push({
				name: "OLL / PLL Parity",
				moves: parityMoves
			});
		}
		const facelets3x3 = extract3x3FromReducedNxN(engine, cur);
		const cube3 = import_cubejs.default.fromString(facelets3x3);
		const sol3Str = cube3.isSolved() ? "" : cube3.solve();
		const phase3Moves = sol3Str ? sol3Str.trim().split(/\s+/) : [];
		rawPhases.push({
			name: "3x3 Finish",
			moves: phase3Moves
		});
		return buildPhasedSolution(rawPhases, simplifyMovesNxN);
	}
	// src/cube/ghostCube.ts
	function vAdd$2(a, b) {
		return {
			x: a.x + b.x,
			y: a.y + b.y,
			z: a.z + b.z
		};
	}
	function vSub$2(a, b) {
		return {
			x: a.x - b.x,
			y: a.y - b.y,
			z: a.z - b.z
		};
	}
	function vScale$2(a, s) {
		return {
			x: a.x * s,
			y: a.y * s,
			z: a.z * s
		};
	}
	function vDot$2(a, b) {
		return a.x * b.x + a.y * b.y + a.z * b.z;
	}
	function vCross$2(a, b) {
		return {
			x: a.y * b.z - a.z * b.y,
			y: a.z * b.x - a.x * b.z,
			z: a.x * b.y - a.y * b.x
		};
	}
	function vLen(a) {
		return Math.hypot(a.x, a.y, a.z);
	}
	function vNorm$1(a) {
		const l = vLen(a) || 1;
		return {
			x: a.x / l,
			y: a.y / l,
			z: a.z / l
		};
	}
	function rotateXYZ(v, rxRad, ryRad, rzRad) {
		const cx = Math.cos(rxRad), sx = Math.sin(rxRad);
		const cy = Math.cos(ryRad), sy = Math.sin(ryRad);
		const cz = Math.cos(rzRad), sz = Math.sin(rzRad);
		const y1 = v.y * cx - v.z * sx;
		const z1 = v.y * sx + v.z * cx;
		const x1 = v.x;
		const x2 = x1 * cy + z1 * sy;
		const z2 = -x1 * sy + z1 * cy;
		const y2 = y1;
		return {
			x: x2 * cz - y2 * sz,
			y: x2 * sz + y2 * cz,
			z: z2
		};
	}
	const DEG = Math.PI / 180;
	const CUT_RX = 16 * DEG;
	const CUT_RY = 16 * DEG;
	const CUT_RZ = 10 * DEG;
	const GHOST_SHELL_HALF = 1.48;
	const GHOST_BASIS = {
		ax: vNorm$1(rotateXYZ({
			x: 1,
			y: 0,
			z: 0
		}, CUT_RX, CUT_RY, CUT_RZ)),
		ay: vNorm$1(rotateXYZ({
			x: 0,
			y: 1,
			z: 0
		}, CUT_RX, CUT_RY, CUT_RZ)),
		az: vNorm$1(rotateXYZ({
			x: 0,
			y: 0,
			z: 1
		}, CUT_RX, CUT_RY, CUT_RZ))
	};
	const CUTS_X = [
		-10,
		-.54,
		.44,
		10
	];
	const CUTS_Y = [
		-10,
		-.44,
		.54,
		10
	];
	const CUTS_Z = [
		-10,
		-.52,
		.46,
		10
	];
	function clipPolyAgainstHalfSpace(poly, n, d) {
		const out = [];
		const eps = 1e-6;
		for (let i = 0; i < poly.length; i++) {
			const a = poly[i];
			const b = poly[(i + 1) % poly.length];
			const da = vDot$2(n, a) - d;
			const db = vDot$2(n, b) - d;
			if (da <= eps) out.push(a);
			if (da > eps && db < -1e-6 || da < -1e-6 && db > eps) {
				const t = da / (da - db);
				out.push({
					x: a.x + (b.x - a.x) * t,
					y: a.y + (b.y - a.y) * t,
					z: a.z + (b.z - a.z) * t
				});
			}
		}
		return out;
	}
	function dedupePoly(poly) {
		const out = [];
		for (const p of poly) if (out.length === 0 || vLen(vSub$2(p, out[out.length - 1])) > 1e-5) out.push(p);
		if (out.length > 1 && vLen(vSub$2(out[0], out[out.length - 1])) <= 1e-5) out.pop();
		return out;
	}
	function buildPolygonFromHalfSpaces(hsList, planeIdx) {
		const target = hsList[planeIdx];
		const n = target.n;
		const t1 = vNorm$1(vCross$2(Math.abs(n.y) < .9 ? {
			x: 0,
			y: 1,
			z: 0
		} : {
			x: 1,
			y: 0,
			z: 0
		}, n));
		const t2 = vNorm$1(vCross$2(n, t1));
		const origin = vScale$2(n, target.d);
		const R = 12;
		let poly = [
			vAdd$2(origin, vAdd$2(vScale$2(t1, -12), vScale$2(t2, -12))),
			vAdd$2(origin, vAdd$2(vScale$2(t1, R), vScale$2(t2, -12))),
			vAdd$2(origin, vAdd$2(vScale$2(t1, R), vScale$2(t2, R))),
			vAdd$2(origin, vAdd$2(vScale$2(t1, -12), vScale$2(t2, R)))
		];
		for (let i = 0; i < hsList.length; i++) {
			if (i === planeIdx) continue;
			poly = clipPolyAgainstHalfSpace(poly, hsList[i].n, hsList[i].d);
			if (poly.length < 3) return [];
		}
		return dedupePoly(poly);
	}
	function getCube3x3StickerIdx(ix, iy, iz, face) {
		switch (face) {
			case "U": return 0 + iz * 3 + ix;
			case "R": return 9 + (2 - iy) * 3 + (2 - iz);
			case "F": return 18 + (2 - iy) * 3 + ix;
			case "D": return 27 + (2 - iz) * 3 + ix;
			case "L": return 36 + (2 - iy) * 3 + iz;
			case "B": return 45 + (2 - iy) * 3 + (2 - ix);
		}
	}
	function projectTo2DNet$1(face, p) {
		const S = GHOST_SHELL_HALF;
		const inv = 1 / (2 * S);
		switch (face) {
			case "U": return [(p.x + S) * inv, (p.z + S) * inv];
			case "D": return [(p.x + S) * inv, (S - p.z) * inv];
			case "F": return [(p.x + S) * inv, (S - p.y) * inv];
			case "B": return [(S - p.x) * inv, (S - p.y) * inv];
			case "R": return [(S - p.z) * inv, (S - p.y) * inv];
			case "L": return [(p.z + S) * inv, (S - p.y) * inv];
		}
	}
	(() => {
		const S = GHOST_SHELL_HALF;
		const pieces = [];
		const faceletsByIndex = new Array(54);
		const shellHalfSpaces = [
			{
				face: "R",
				n: {
					x: 1,
					y: 0,
					z: 0
				},
				d: S
			},
			{
				face: "L",
				n: {
					x: -1,
					y: 0,
					z: 0
				},
				d: S
			},
			{
				face: "U",
				n: {
					x: 0,
					y: 1,
					z: 0
				},
				d: S
			},
			{
				face: "D",
				n: {
					x: 0,
					y: -1,
					z: 0
				},
				d: S
			},
			{
				face: "F",
				n: {
					x: 0,
					y: 0,
					z: 1
				},
				d: S
			},
			{
				face: "B",
				n: {
					x: 0,
					y: 0,
					z: -1
				},
				d: S
			}
		];
		for (let ix = 0; ix < 3; ix++) for (let iy = 0; iy < 3; iy++) for (let iz = 0; iz < 3; iz++) {
			if (ix === 1 && iy === 1 && iz === 1) continue;
			const hsList = [
				...shellHalfSpaces.map((s) => ({
					n: s.n,
					d: s.d
				})),
				{
					n: GHOST_BASIS.ax,
					d: CUTS_X[ix + 1]
				},
				{
					n: vScale$2(GHOST_BASIS.ax, -1),
					d: -CUTS_X[ix]
				},
				{
					n: GHOST_BASIS.ay,
					d: CUTS_Y[iy + 1]
				},
				{
					n: vScale$2(GHOST_BASIS.ay, -1),
					d: -CUTS_Y[iy]
				},
				{
					n: GHOST_BASIS.az,
					d: CUTS_Z[iz + 1]
				},
				{
					n: vScale$2(GHOST_BASIS.az, -1),
					d: -CUTS_Z[iz]
				}
			];
			const polys = [];
			for (let i = 0; i < hsList.length; i++) {
				const pts = buildPolygonFromHalfSpaces(hsList, i);
				if (pts.length >= 3) polys.push({
					idx: i,
					pts,
					normal: hsList[i].n
				});
			}
			const centroid = {
				x: 0,
				y: 0,
				z: 0
			};
			let vCount = 0;
			for (const p of polys) for (const v of p.pts) {
				centroid.x += v.x;
				centroid.y += v.y;
				centroid.z += v.z;
				vCount++;
			}
			if (vCount > 0) {
				centroid.x /= vCount;
				centroid.y /= vCount;
				centroid.z /= vCount;
			}
			const bodyTris = [];
			for (const poly of polys) {
				const v0 = poly.pts[0];
				for (let i = 1; i < poly.pts.length - 1; i++) {
					const va = poly.pts[i];
					const vb = poly.pts[i + 1];
					if (vDot$2(vCross$2(vSub$2(va, v0), vSub$2(vb, v0)), poly.normal) >= 0) bodyTris.push([
						v0,
						va,
						vb
					]);
					else bodyTris.push([
						v0,
						vb,
						va
					]);
				}
			}
			const facelets = [];
			for (const poly of polys) if (poly.idx < 6) {
				const face = shellHalfSpaces[poly.idx].face;
				const stickerIndex = getCube3x3StickerIdx(ix, iy, iz, face);
				const v0 = poly.pts[0];
				const orderedPts = vDot$2(vCross$2(vSub$2(poly.pts[1], v0), vSub$2(poly.pts[2], v0)), poly.normal) >= 0 ? poly.pts : [...poly.pts].reverse();
				const poly2D = orderedPts.map((pt) => projectTo2DNet$1(face, pt));
				const fl = {
					stickerIndex,
					face,
					ix,
					iy,
					iz,
					normal: poly.normal,
					poly3D: orderedPts,
					poly2D
				};
				facelets.push(fl);
				faceletsByIndex[stickerIndex] = fl;
			}
			let isCenterFace;
			const centerMatches = [
				iy === 2 && ix === 1 && iz === 1 ? "U" : null,
				ix === 2 && iy === 1 && iz === 1 ? "R" : null,
				iz === 2 && ix === 1 && iy === 1 ? "F" : null,
				iy === 0 && ix === 1 && iz === 1 ? "D" : null,
				ix === 0 && iy === 1 && iz === 1 ? "L" : null,
				iz === 0 && ix === 1 && iy === 1 ? "B" : null
			].filter(Boolean);
			if (centerMatches.length === 1) isCenterFace = centerMatches[0];
			pieces.push({
				ix,
				iy,
				iz,
				centroid,
				isCenterFace,
				bodyTris,
				facelets
			});
		}
		return {
			pieces,
			faceletsByIndex
		};
	})();
	function createSolvedGhost() {
		return {
			stickers: createSolvedStickers(),
			centerOri: [
				0,
				0,
				0,
				0,
				0,
				0
			]
		};
	}
	function applyMoveGhost(state, move) {
		const face = move[0];
		const suf = move.slice(1);
		const turns = suf === "2" ? 2 : suf === "'" ? 3 : 1;
		const fi = FACE_ORDER.indexOf(face);
		const nextOri = [...state.centerOri];
		nextOri[fi] = (nextOri[fi] + turns) % 4;
		return {
			stickers: applyMove(state.stickers, move),
			centerOri: nextOri
		};
	}
	function isSolvedGhost(state) {
		return isSolvedState(state.stickers) && state.centerOri.every((o) => o === 0);
	}
	let cachedGhostCenterTable = null;
	function invertSeq(seq) {
		return [...seq].reverse().map(invertMove);
	}
	function encodeGhostCenterOri(o) {
		return ((((o[0] * 4 + o[1]) * 4 + o[2]) * 4 + o[3]) * 4 + o[4]) * 4 + o[5];
	}
	function getGhostCenterTable() {
		if (cachedGhostCenterTable) return cachedGhostCenterTable;
		const rotX = {
			U: "B",
			B: "D",
			D: "F",
			F: "U",
			R: "R",
			L: "L"
		};
		const rotY = {
			U: "U",
			D: "D",
			F: "L",
			L: "B",
			B: "R",
			R: "F"
		};
		const composeMap = (a, b) => {
			const res = {};
			for (const f of FACE_ORDER) res[f] = a[b[f]];
			return res;
		};
		const rotZ = composeMap(composeMap(rotX, composeMap(rotX, rotX)), composeMap(rotY, rotX));
		const rotations = [];
		const seenRot = /* @__PURE__ */ new Set();
		let rx = {
			U: "U",
			R: "R",
			F: "F",
			D: "D",
			L: "L",
			B: "B"
		};
		for (let ix = 0; ix < 4; ix++) {
			let ry = rx;
			for (let iy = 0; iy < 4; iy++) {
				let rz = ry;
				for (let iz = 0; iz < 4; iz++) {
					const key = FACE_ORDER.map((f) => rz[f]).join("");
					if (!seenRot.has(key)) {
						seenRot.add(key);
						rotations.push(rz);
					}
					rz = composeMap(rz, rotZ);
				}
				ry = composeMap(ry, rotY);
			}
			rx = composeMap(rx, rotX);
		}
		const baseTemplates = [
			parseMoves("R L U2 R' L' U R L U2 R' L' U"),
			parseMoves("R' L U R L' F B' D' U R' D U' F' B"),
			parseMoves("U L R' F2 B2 R' L D' R L' F2 B2 L' R")
		];
		const ops = [];
		const seenOri = /* @__PURE__ */ new Set();
		for (const tmpl of baseTemplates) for (const rot of rotations) for (const inverted of [false, true]) {
			const rotated = tmpl.map((m) => `${rot[m[0]]}${m.slice(1)}`);
			const seq = inverted ? invertSeq(rotated) : rotated;
			let st = createSolvedGhost();
			for (const m of seq) st = applyMoveGhost(st, m);
			if (!isSolvedState(st.stickers)) continue;
			const oriKey = st.centerOri.join(",");
			if (oriKey === "0,0,0,0,0,0" || seenOri.has(oriKey)) continue;
			seenOri.add(oriKey);
			ops.push({
				seq,
				ori: st.centerOri
			});
		}
		ops.sort((a, b) => a.seq.length - b.seq.length);
		const dist = (/* @__PURE__ */ new Int16Array(4096)).fill(999);
		const prevState = (/* @__PURE__ */ new Int16Array(4096)).fill(-1);
		const prevOp = (/* @__PURE__ */ new Int16Array(4096)).fill(-1);
		const buckets = Array.from({ length: 84 }, () => []);
		dist[0] = 0;
		buckets[0].push(0);
		for (let d = 0; d < buckets.length; d++) {
			const bucket = buckets[d];
			for (let bi = 0; bi < bucket.length; bi++) {
				const id = bucket[bi];
				if (dist[id] !== d) continue;
				const o0 = id >> 10 & 3;
				const o1 = id >> 8 & 3;
				const o2 = id >> 6 & 3;
				const o3 = id >> 4 & 3;
				const o4 = id >> 2 & 3;
				const o5 = id & 3;
				for (let oi = 0; oi < ops.length; oi++) {
					const op = ops[oi];
					const nd = d + op.seq.length;
					if (nd >= buckets.length) continue;
					const n0 = o0 - op.ori[0] + 4 & 3;
					const n1 = o1 - op.ori[1] + 4 & 3;
					const n2 = o2 - op.ori[2] + 4 & 3;
					const n3 = o3 - op.ori[3] + 4 & 3;
					const n4 = o4 - op.ori[4] + 4 & 3;
					const n5 = o5 - op.ori[5] + 4 & 3;
					const nid = ((((n0 * 4 + n1) * 4 + n2) * 4 + n3) * 4 + n4) * 4 + n5;
					if (nd < dist[nid]) {
						dist[nid] = nd;
						prevState[nid] = id;
						prevOp[nid] = oi;
						buckets[nd].push(nid);
					}
				}
			}
		}
		cachedGhostCenterTable = {
			ops,
			dist,
			prevState,
			prevOp
		};
		return cachedGhostCenterTable;
	}
	function simplifyCubeMoves(moves) {
		const stack = [];
		for (const m of moves) {
			if (stack.length === 0) {
				stack.push(m);
				continue;
			}
			const prev = stack[stack.length - 1];
			if (prev[0] === m[0]) {
				stack.pop();
				const tot = ((prev.endsWith("2") ? 2 : prev.endsWith("'") ? 3 : 1) + (m.endsWith("2") ? 2 : m.endsWith("'") ? 3 : 1)) % 4;
				const f = m[0];
				if (tot === 1) stack.push(f);
				else if (tot === 2) stack.push(`${f}2`);
				else if (tot === 3) stack.push(`${f}'`);
			} else stack.push(m);
		}
		return stack;
	}
	function solveGhostCubePhasedFromStickers(stickers, initialCenterOri = [
		0,
		0,
		0,
		0,
		0,
		0
	]) {
		const val = validateCubeState(stickers);
		if (!val.valid || !val.faceletString) throw new Error(val.error ?? "Invalid Ghost Cube state.");
		let curState = {
			stickers: [...stickers],
			centerOri: [...initialCenterOri]
		};
		if (isSolvedGhost(curState)) return {
			moves: [],
			phases: []
		};
		const cube = import_cubejs.default.fromString(val.faceletString);
		const sol3 = cube.isSolved() ? [] : parseMoves(cube.solve());
		for (const m of sol3) curState = applyMoveGhost(curState, m);
		const table = getGhostCenterTable();
		let startId = encodeGhostCenterOri(curState.centerOri);
		if (table.dist[startId] >= 999) {
			const adjusted = [...curState.centerOri];
			adjusted[0] = adjusted[0] + 3 & 3;
			startId = encodeGhostCenterOri(adjusted);
		}
		const centerMoves = [];
		let curId = startId;
		while (curId !== 0 && table.prevOp[curId] !== -1) {
			const oi = table.prevOp[curId];
			centerMoves.push(...table.ops[oi].seq);
			curId = table.prevState[curId];
		}
		return buildPhasedSolution([{
			name: "Shape & Corners/Edges",
			moves: sol3
		}, {
			name: "Center Alignment",
			moves: centerMoves
		}], simplifyCubeMoves);
	}
	parseMoves("U2 D2 R2 L2 F2 B2"), parseMoves("R U' F L' D B'"), parseMoves("F L F U' R U F2 L2 U' L' B D' B' L2 U"), parseMoves("R L U2 R' L' U R L U2 R' L' U");
	// src/cube/helicopterCube.ts
	const HELICOPTER_MOVES = [
		"UF",
		"UR",
		"UB",
		"UL",
		"FR",
		"FL",
		"BR",
		"BL",
		"DF",
		"DR",
		"DB",
		"DL"
	];
	const HELICOPTER_SHELL_HALF = 1.48;
	const EDGE_AXES_UNNORM = {
		UF: [
			0,
			1,
			1
		],
		UR: [
			1,
			1,
			0
		],
		UB: [
			0,
			1,
			-1
		],
		UL: [
			-1,
			1,
			0
		],
		DF: [
			0,
			-1,
			1
		],
		DR: [
			1,
			-1,
			0
		],
		DB: [
			0,
			-1,
			-1
		],
		DL: [
			-1,
			-1,
			0
		],
		FR: [
			1,
			0,
			1
		],
		FL: [
			-1,
			0,
			1
		],
		BR: [
			1,
			0,
			-1
		],
		BL: [
			-1,
			0,
			-1
		]
	};
	(() => {
		const res = {};
		const invSqrt2 = 1 / Math.SQRT2;
		for (const m of HELICOPTER_MOVES) {
			const [x, y, z] = EDGE_AXES_UNNORM[m];
			res[m] = [
				x * invSqrt2,
				y * invSqrt2,
				z * invSqrt2
			];
		}
		return res;
	})();
	const FACE_AXES = {
		U: {
			n: {
				x: 0,
				y: 1,
				z: 0
			},
			r: {
				x: 1,
				y: 0,
				z: 0
			},
			d: {
				x: 0,
				y: 0,
				z: 1
			}
		},
		D: {
			n: {
				x: 0,
				y: -1,
				z: 0
			},
			r: {
				x: 1,
				y: 0,
				z: 0
			},
			d: {
				x: 0,
				y: 0,
				z: -1
			}
		},
		F: {
			n: {
				x: 0,
				y: 0,
				z: 1
			},
			r: {
				x: 1,
				y: 0,
				z: 0
			},
			d: {
				x: 0,
				y: -1,
				z: 0
			}
		},
		B: {
			n: {
				x: 0,
				y: 0,
				z: -1
			},
			r: {
				x: -1,
				y: 0,
				z: 0
			},
			d: {
				x: 0,
				y: -1,
				z: 0
			}
		},
		R: {
			n: {
				x: 1,
				y: 0,
				z: 0
			},
			r: {
				x: 0,
				y: 0,
				z: -1
			},
			d: {
				x: 0,
				y: -1,
				z: 0
			}
		},
		L: {
			n: {
				x: -1,
				y: 0,
				z: 0
			},
			r: {
				x: 0,
				y: 0,
				z: 1
			},
			d: {
				x: 0,
				y: -1,
				z: 0
			}
		}
	};
	const QUADS = [
		[-1, -1],
		[1, -1],
		[1, 1],
		[-1, 1]
	];
	function vAdd$1(a, b) {
		return {
			x: a.x + b.x,
			y: a.y + b.y,
			z: a.z + b.z
		};
	}
	function vSub$1(a, b) {
		return {
			x: a.x - b.x,
			y: a.y - b.y,
			z: a.z - b.z
		};
	}
	function vScale$1(a, s) {
		return {
			x: a.x * s,
			y: a.y * s,
			z: a.z * s
		};
	}
	function vDot$1(a, b) {
		return a.x * b.x + a.y * b.y + a.z * b.z;
	}
	function vCross$1(a, b) {
		return {
			x: a.y * b.z - a.z * b.y,
			y: a.z * b.x - a.x * b.z,
			z: a.x * b.y - a.y * b.x
		};
	}
	function orientTriOutward(a, b, c, refCenter) {
		if (vDot$1(vCross$1(vSub$1(b, a), vSub$1(c, a)), vSub$1(vScale$1(vAdd$1(vAdd$1(a, b), c), 1 / 3), refCenter)) < 0) return [
			a,
			c,
			b
		];
		return [
			a,
			b,
			c
		];
	}
	function orientTriToNormal(a, b, c, normal) {
		return vDot$1(vCross$1(vSub$1(b, a), vSub$1(c, a)), normal) >= 0 ? [
			a,
			b,
			c
		] : [
			a,
			c,
			b
		];
	}
	function projectTo2DNet(face, pUnit) {
		const ax = FACE_AXES[face];
		const rx = vDot$1(pUnit, ax.r);
		const dy = vDot$1(pUnit, ax.d);
		return [(rx + 1) * .5, (dy + 1) * .5];
	}
	const HELICOPTER_GEOMETRY = (() => {
		const S = HELICOPTER_SHELL_HALF;
		const pieces = [];
		const faceletsByIndex = new Array(48);
		const coreTris = [];
		const coreScale = S * .935;
		const origin = {
			x: 0,
			y: 0,
			z: 0
		};
		for (const m of HELICOPTER_MOVES) {
			const [ex, ey, ez] = EDGE_AXES_UNNORM[m];
			const verts = [];
			if (ex === 0) verts.push({
				x: 0,
				y: ey * coreScale,
				z: 0
			}, {
				x: .5 * coreScale,
				y: .5 * ey * coreScale,
				z: .5 * ez * coreScale
			}, {
				x: 0,
				y: 0,
				z: ez * coreScale
			}, {
				x: -.5 * coreScale,
				y: .5 * ey * coreScale,
				z: .5 * ez * coreScale
			});
			else if (ey === 0) verts.push({
				x: ex * coreScale,
				y: 0,
				z: 0
			}, {
				x: .5 * ex * coreScale,
				y: .5 * coreScale,
				z: .5 * ez * coreScale
			}, {
				x: 0,
				y: 0,
				z: ez * coreScale
			}, {
				x: .5 * ex * coreScale,
				y: -.5 * coreScale,
				z: .5 * ez * coreScale
			});
			else verts.push({
				x: ex * coreScale,
				y: 0,
				z: 0
			}, {
				x: .5 * ex * coreScale,
				y: .5 * ey * coreScale,
				z: .5 * coreScale
			}, {
				x: 0,
				y: ey * coreScale,
				z: 0
			}, {
				x: .5 * ex * coreScale,
				y: .5 * ey * coreScale,
				z: -.5 * coreScale
			});
			coreTris.push(orientTriOutward(verts[0], verts[1], verts[2], origin), orientTriOutward(verts[0], verts[2], verts[3], origin));
		}
		const stickerCentersUnit = [];
		for (let f = 0; f < 6; f++) {
			const face = FACE_ORDER[f];
			const ax = FACE_AXES[face];
			for (let k = 0; k < 8; k++) {
				const q = QUADS[k % 4];
				const isPetal = k >= 4;
				const s = isPetal ? 1 / 3 : 2 / 3;
				const v = vAdd$1(ax.n, vAdd$1(vScale$1(ax.r, q[0] * s), vScale$1(ax.d, q[1] * s)));
				stickerCentersUnit.push({
					idx: f * 8 + k,
					face,
					isPetal,
					v
				});
			}
		}
		const findStickerIndex = (face, isPetal, p0, p1, p2) => {
			const c = vScale$1(vAdd$1(vAdd$1(p0, p1), p2), 1 / 3);
			let bestIdx = -1;
			let bestD = 1e400;
			for (const sc of stickerCentersUnit) {
				if (sc.face !== face || sc.isPetal !== isPetal) continue;
				const d = Math.hypot(c.x - sc.v.x, c.y - sc.v.y, c.z - sc.v.z);
				if (d < bestD) {
					bestD = d;
					bestIdx = sc.idx;
				}
			}
			return bestIdx;
		};
		for (const [sx, sy, sz] of [
			[
				1,
				1,
				1
			],
			[
				-1,
				1,
				1
			],
			[
				-1,
				1,
				-1
			],
			[
				1,
				1,
				-1
			],
			[
				1,
				-1,
				1
			],
			[
				-1,
				-1,
				1
			],
			[
				-1,
				-1,
				-1
			],
			[
				1,
				-1,
				-1
			]
		]) {
			const v0 = {
				x: sx,
				y: sy,
				z: sz
			};
			const v1 = {
				x: 0,
				y: sy,
				z: sz
			};
			const v2 = {
				x: sx,
				y: 0,
				z: sz
			};
			const v3 = {
				x: sx,
				y: sy,
				z: 0
			};
			const unitCentroid = vScale$1(vAdd$1(vAdd$1(v0, v1), vAdd$1(v2, v3)), .25);
			const centroid = vScale$1(unitCentroid, S);
			const tags = {};
			for (const m of HELICOPTER_MOVES) {
				const [ex, ey, ez] = EDGE_AXES_UNNORM[m];
				if (unitCentroid.x * ex + unitCentroid.y * ey + unitCentroid.z * ez > 1) tags[m] = true;
			}
			const sVerts = [
				v0,
				v1,
				v2,
				v3
			].map((v) => vScale$1(v, S));
			const bodyTris = [
				orientTriOutward(sVerts[0], sVerts[1], sVerts[3], centroid),
				orientTriOutward(sVerts[0], sVerts[2], sVerts[3], centroid),
				orientTriOutward(sVerts[0], sVerts[1], sVerts[2], centroid),
				orientTriOutward(sVerts[1], sVerts[2], sVerts[3], centroid)
			];
			const cornerFaces = [
				{
					face: sy > 0 ? "U" : "D",
					unitTri: [
						v0,
						v1,
						v3
					]
				},
				{
					face: sx > 0 ? "R" : "L",
					unitTri: [
						v0,
						v2,
						v3
					]
				},
				{
					face: sz > 0 ? "F" : "B",
					unitTri: [
						v0,
						v1,
						v2
					]
				}
			];
			const facelets = [];
			for (const cf of cornerFaces) {
				const n = FACE_AXES[cf.face].n;
				const orderedUnit = orientTriToNormal(cf.unitTri[0], cf.unitTri[1], cf.unitTri[2], n);
				const stickerIndex = findStickerIndex(cf.face, false, orderedUnit[0], orderedUnit[1], orderedUnit[2]);
				const poly3D = [
					vScale$1(orderedUnit[0], S),
					vScale$1(orderedUnit[1], S),
					vScale$1(orderedUnit[2], S)
				];
				const poly2D = [
					projectTo2DNet(cf.face, orderedUnit[0]),
					projectTo2DNet(cf.face, orderedUnit[1]),
					projectTo2DNet(cf.face, orderedUnit[2])
				];
				const fl = {
					stickerIndex,
					face: cf.face,
					isPetal: false,
					normal: n,
					poly3D,
					poly2D
				};
				facelets.push(fl);
				faceletsByIndex[stickerIndex] = fl;
			}
			pieces.push({
				id: `C_${sx}_${sy}_${sz}`,
				isCorner: true,
				centroid,
				tags,
				bodyTris,
				facelets
			});
		}
		for (let f = 0; f < 6; f++) {
			const face = FACE_ORDER[f];
			const ax = FACE_AXES[face];
			for (let qIdx = 0; qIdx < 4; qIdx++) {
				const [qr, qd] = QUADS[qIdx];
				const v0 = ax.n;
				const v1 = vAdd$1(ax.n, vScale$1(ax.r, qr));
				const v2 = vAdd$1(ax.n, vScale$1(ax.d, qd));
				const v3 = vScale$1(vAdd$1(vAdd$1(ax.n, vScale$1(ax.r, qr)), vScale$1(ax.d, qd)), .5);
				const unitCentroid = vScale$1(vAdd$1(vAdd$1(v0, v1), vAdd$1(v2, v3)), .25);
				const centroid = vScale$1(unitCentroid, S);
				const tags = {};
				for (const m of HELICOPTER_MOVES) {
					const [ex, ey, ez] = EDGE_AXES_UNNORM[m];
					if (unitCentroid.x * ex + unitCentroid.y * ey + unitCentroid.z * ez > 1) tags[m] = true;
				}
				const sVerts = [
					v0,
					v1,
					v2,
					v3
				].map((v) => vScale$1(v, S));
				const bodyTris = [
					orientTriOutward(sVerts[0], sVerts[1], sVerts[2], centroid),
					orientTriOutward(sVerts[0], sVerts[1], sVerts[3], centroid),
					orientTriOutward(sVerts[1], sVerts[2], sVerts[3], centroid),
					orientTriOutward(sVerts[2], sVerts[0], sVerts[3], centroid)
				];
				const orderedUnit = orientTriToNormal(v0, v1, v2, ax.n);
				const stickerIndex = f * 8 + 4 + qIdx;
				const poly3D = [
					vScale$1(orderedUnit[0], S),
					vScale$1(orderedUnit[1], S),
					vScale$1(orderedUnit[2], S)
				];
				const poly2D = [
					projectTo2DNet(face, orderedUnit[0]),
					projectTo2DNet(face, orderedUnit[1]),
					projectTo2DNet(face, orderedUnit[2])
				];
				const fl = {
					stickerIndex,
					face,
					isPetal: true,
					normal: ax.n,
					poly3D,
					poly2D
				};
				faceletsByIndex[stickerIndex] = fl;
				pieces.push({
					id: `P_${face}_${qIdx}`,
					isCorner: false,
					centroid,
					tags,
					bodyTris,
					facelets: [fl]
				});
			}
		}
		return {
			pieces,
			faceletsByIndex,
			coreTris
		};
	})();
	const MOVE_PERMS$1 = (() => {
		const stickerCentersUnit = new Array(48);
		for (let i = 0; i < 48; i++) {
			const p = HELICOPTER_GEOMETRY.faceletsByIndex[i].poly3D;
			stickerCentersUnit[i] = vScale$1(vAdd$1(vAdd$1(p[0], p[1]), p[2]), 1 / (3 * HELICOPTER_SHELL_HALF));
		}
		const perms = {};
		for (const m of HELICOPTER_MOVES) {
			const [ex, ey, ez] = EDGE_AXES_UNNORM[m];
			const perm = Array.from({ length: 48 }, (_, i) => i);
			for (let i = 0; i < 48; i++) {
				const sv = stickerCentersUnit[i];
				const dot = sv.x * ex + sv.y * ey + sv.z * ez;
				if (dot > 1.01) {
					const rx = dot * ex - sv.x;
					const ry = dot * ey - sv.y;
					const rz = dot * ez - sv.z;
					let target = -1;
					for (let j = 0; j < 48; j++) {
						const tv = stickerCentersUnit[j];
						if (Math.abs(tv.x - rx) < 1e-4 && Math.abs(tv.y - ry) < 1e-4 && Math.abs(tv.z - rz) < 1e-4) {
							target = j;
							break;
						}
					}
					if (target >= 0) perm[target] = i;
				}
			}
			perms[m] = perm;
		}
		return perms;
	})();
	function isSolvedHelicopter(stickers) {
		if (stickers.length !== 48) return false;
		for (let f = 0; f < 6; f++) {
			const base = stickers[f * 8];
			if (base === "X") return false;
			for (let k = 1; k < 8; k++) if (stickers[f * 8 + k] !== base) return false;
		}
		return true;
	}
	const CORNER_SLOTS = [
		[
			2,
			17,
			8
		],
		[
			3,
			33,
			16
		],
		[
			0,
			41,
			32
		],
		[
			1,
			9,
			40
		],
		[
			25,
			11,
			18
		],
		[
			24,
			19,
			34
		],
		[
			27,
			35,
			42
		],
		[
			26,
			43,
			10
		]
	];
	const CORNER_COLORS = [
		[
			"U",
			"F",
			"R"
		],
		[
			"U",
			"L",
			"F"
		],
		[
			"U",
			"B",
			"L"
		],
		[
			"U",
			"R",
			"B"
		],
		[
			"D",
			"R",
			"F"
		],
		[
			"D",
			"F",
			"L"
		],
		[
			"D",
			"L",
			"B"
		],
		[
			"D",
			"B",
			"R"
		]
	];
	const PETAL_ORBITS = [
		[
			4,
			14,
			23,
			29,
			37,
			44
		],
		[
			5,
			12,
			22,
			28,
			39,
			45
		],
		[
			6,
			13,
			20,
			31,
			38,
			47
		],
		[
			7,
			15,
			21,
			30,
			36,
			46
		]
	];
	function permParity$1(perm) {
		let inv = 0;
		for (let i = 0; i < perm.length; i++) for (let j = i + 1; j < perm.length; j++) if (perm[i] > perm[j]) inv++;
		return inv & 1;
	}
	function validateHelicopterState(stickers) {
		if (stickers.length !== 48) return {
			valid: false,
			error: "Helicopter Cube must have exactly 48 stickers."
		};
		const blanks = stickers.filter((c) => c === "X").length;
		if (blanks > 0) return {
			valid: false,
			error: `${blanks} sticker(s) are still uncolored. Please fill all 48 triangles (24 corners + 24 center petals).`
		};
		const counts = {
			U: 0,
			R: 0,
			F: 0,
			D: 0,
			L: 0,
			B: 0
		};
		for (const c of stickers) if (c !== "X") counts[c]++;
		for (const face of FACE_ORDER) if (counts[face] !== 8) return {
			valid: false,
			error: `${COLOR_PALETTE[face].nameVi} currently has ${counts[face]} stickers (each color must have exactly 8).`
		};
		const cp = new Array(8);
		const co = new Array(8);
		const seenCorner = /* @__PURE__ */ new Set();
		for (let i = 0; i < 8; i++) {
			const [a, b, c] = CORNER_SLOTS[i].map((idx) => stickers[idx]);
			let matchedPiece = -1;
			let matchedOri = -1;
			for (let p = 0; p < 8; p++) {
				const [c0, c1, c2] = CORNER_COLORS[p];
				if (a === c0 && b === c1 && c === c2) {
					matchedPiece = p;
					matchedOri = 0;
					break;
				}
				if (a === c1 && b === c2 && c === c0) {
					matchedPiece = p;
					matchedOri = 1;
					break;
				}
				if (a === c2 && b === c0 && c === c1) {
					matchedPiece = p;
					matchedOri = 2;
					break;
				}
			}
			if (matchedPiece === -1) return {
				valid: false,
				error: `Corner #${i + 1} (${a}-${b}-${c}) has an invalid or mirrored color combination.`
			};
			if (seenCorner.has(matchedPiece)) return {
				valid: false,
				error: "Duplicate corner 3-color piece detected. Please recheck the 24 corner triangles."
			};
			seenCorner.add(matchedPiece);
			cp[i] = matchedPiece;
			co[i] = matchedOri;
		}
		if (co.reduce((acc, v) => acc + v, 0) % 3 !== 0) return {
			valid: false,
			error: "Corner twist parity error: Total twist across all 8 corners is not divisible by 3."
		};
		const petalOrbs = [];
		let orbParityXor = 0;
		for (let o = 0; o < 4; o++) {
			const orb = PETAL_ORBITS[o];
			const perm = new Array(6);
			const seenColors = /* @__PURE__ */ new Set();
			for (let k = 0; k < 6; k++) {
				const col = stickers[orb[k]];
				if (seenColors.has(col)) return {
					valid: false,
					error: `Center petal orbit #${o + 1} has a duplicate ${COLOR_PALETTE[col].nameVi} sticker. Each symmetric 6-petal orbit must contain all 6 distinct colors.`
				};
				seenColors.add(col);
				perm[k] = FACE_ORDER.indexOf(col);
			}
			petalOrbs.push(perm);
			orbParityXor ^= permParity$1(perm);
		}
		if (orbParityXor !== 0) return {
			valid: false,
			error: "Center petal parity error: Combined permutation parity across the 4 petal orbits is invalid (two petals may be swapped)."
		};
		return {
			valid: true,
			cp,
			co,
			petalOrbs
		};
	}
	let cachedTables = null;
	function encodeD(cp, co) {
		let p4 = 0, p5 = 0, p6 = 0, p7 = 0;
		let o4 = 0, o5 = 0, o6 = 0, o7 = 0;
		for (let s = 0; s < 8; s++) {
			const p = cp[s];
			if (p === 4) {
				p4 = s;
				o4 = co[s];
			} else if (p === 5) {
				p5 = s;
				o5 = co[s];
			} else if (p === 6) {
				p6 = s;
				o6 = co[s];
			} else if (p === 7) {
				p7 = s;
				o7 = co[s];
			}
		}
		let permIdx = p4 * 210;
		permIdx += (p5 - (p5 > p4 ? 1 : 0)) * 30;
		permIdx += (p6 - (p6 > p4 ? 1 : 0) - (p6 > p5 ? 1 : 0)) * 5;
		permIdx += p7 - (p7 > p4 ? 1 : 0) - (p7 > p5 ? 1 : 0) - (p7 > p6 ? 1 : 0);
		return permIdx * 81 + ((o4 * 3 + o5) * 3 + o6) * 3 + o7;
	}
	function encodeU(cp, co) {
		let permIdx = 0;
		for (let i = 0; i < 4; i++) {
			let smaller = 0;
			for (let j = i + 1; j < 4; j++) if (cp[j] < cp[i]) smaller++;
			permIdx = permIdx * (4 - i) + smaller;
		}
		return permIdx * 27 + (co[0] * 3 + co[1]) * 3 + co[2];
	}
	function encodeS6(perm) {
		let code = 0;
		for (let i = 0; i < 6; i++) {
			let smaller = 0;
			for (let j = i + 1; j < 6; j++) if (perm[j] < perm[i]) smaller++;
			code = code * (6 - i) + smaller;
		}
		return code;
	}
	function decodeS6(code) {
		const avail = [
			0,
			1,
			2,
			3,
			4,
			5
		];
		const perm = new Array(6);
		let fact = 120;
		let rem = code;
		for (let i = 0; i < 6; i++) {
			const idx = Math.floor(rem / fact);
			rem %= fact;
			perm[i] = avail.splice(idx, 1)[0];
			if (i < 5) fact /= 5 - i;
		}
		return perm;
	}
	function getOrbitPermFromState(st, o) {
		const orb = PETAL_ORBITS[o];
		return orb.map((idx) => orb.indexOf(st[idx]));
	}
	function simplifyHelicopterMoves(seq) {
		const out = [];
		for (const m of seq) if (out.length > 0 && out[out.length - 1] === m) out.pop();
		else out.push(m);
		return out;
	}
	function getSolverTables$1() {
		if (cachedTables) return cachedTables;
		const moveCp = [];
		const moveCo = [];
		for (const m of HELICOPTER_MOVES) {
			const perm = MOVE_PERMS$1[m];
			const cp = /* @__PURE__ */ new Uint8Array(8);
			const co = /* @__PURE__ */ new Uint8Array(8);
			for (let c = 0; c < 8; c++) {
				const src = perm[CORNER_SLOTS[c][0]];
				const sc = CORNER_SLOTS.findIndex((sl) => sl.includes(src));
				cp[c] = sc;
				co[c] = CORNER_SLOTS[sc].indexOf(src);
			}
			moveCp.push(cp);
			moveCo.push(co);
		}
		const distD = (/* @__PURE__ */ new Int8Array(136080)).fill(-1);
		const qD = /* @__PURE__ */ new Int32Array(136080);
		const packedQ = /* @__PURE__ */ new Int32Array(136080);
		const packD = (p4, p5, p6, p7, o4, o5, o6, o7) => p4 | p5 << 3 | p6 << 6 | p7 << 9 | o4 << 12 | o5 << 15 | o6 << 18 | o7 << 21;
		let head = 0;
		let tail = 0;
		const solvedD = encodeD([
			0,
			1,
			2,
			3,
			4,
			5,
			6,
			7
		], [
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0
		]);
		distD[solvedD] = 0;
		qD[tail] = solvedD;
		packedQ[tail++] = packD(4, 5, 6, 7, 0, 0, 0, 0);
		while (head < tail) {
			const id = qD[head];
			const pk = packedQ[head++];
			const d = distD[id];
			const p4 = pk & 7;
			const p5 = pk >> 3 & 7;
			const p6 = pk >> 6 & 7;
			const p7 = pk >> 9 & 7;
			const o4 = pk >> 12 & 7;
			const o5 = pk >> 15 & 7;
			const o6 = pk >> 18 & 7;
			const o7 = pk >> 21 & 7;
			for (let m = 0; m < 12; m++) {
				const mcp = moveCp[m];
				const mco = moveCo[m];
				const np4 = mcp[p4];
				const np5 = mcp[p5];
				const np6 = mcp[p6];
				const np7 = mcp[p7];
				const no4 = (o4 + mco[np4]) % 3;
				const no5 = (o5 + mco[np5]) % 3;
				const no6 = (o6 + mco[np6]) % 3;
				const no7 = (o7 + mco[np7]) % 3;
				let permIdx = np4 * 210;
				permIdx += (np5 - (np5 > np4 ? 1 : 0)) * 30;
				permIdx += (np6 - (np6 > np4 ? 1 : 0) - (np6 > np5 ? 1 : 0)) * 5;
				permIdx += np7 - (np7 > np4 ? 1 : 0) - (np7 > np5 ? 1 : 0) - (np7 > np6 ? 1 : 0);
				const nid = permIdx * 81 + ((no4 * 3 + no5) * 3 + no6) * 3 + no7;
				if (distD[nid] === -1) {
					distD[nid] = d + 1;
					qD[tail] = nid;
					packedQ[tail++] = packD(np4, np5, np6, np7, no4, no5, no6, no7);
				}
			}
		}
		const distU = (/* @__PURE__ */ new Int8Array(648)).fill(-1);
		const qU = [{
			id: 0,
			cp: [
				0,
				1,
				2,
				3
			],
			co: [
				0,
				0,
				0,
				0
			]
		}];
		distU[0] = 0;
		for (let hi = 0; hi < qU.length; hi++) {
			const { id, cp, co } = qU[hi];
			for (let m = 0; m < 4; m++) {
				const mcp = moveCp[m];
				const mco = moveCo[m];
				const ncp = [
					0,
					1,
					2,
					3
				].map((s) => cp[mcp[s]]);
				const nco = [
					0,
					1,
					2,
					3
				].map((s) => (co[mcp[s]] + mco[s]) % 3);
				const nid = encodeU(ncp, nco);
				if (distU[nid] === -1) {
					distU[nid] = distU[id] + 1;
					qU.push({
						id: nid,
						cp: ncp,
						co: nco
					});
				}
			}
		}
		const applySeqIdx = (seq) => {
			let st = Array.from({ length: 48 }, (_, i) => i);
			for (const m of seq) {
				const p = MOVE_PERMS$1[m];
				const nst = new Array(48);
				for (let i = 0; i < 48; i++) nst[i] = st[p[i]];
				st = nst;
			}
			return st;
		};
		const cornersFixed = (st) => {
			for (const sl of CORNER_SLOTS) for (const idx of sl) if (st[idx] !== idx) return false;
			return true;
		};
		const pureMacros = [];
		const seenMacroPerm = /* @__PURE__ */ new Set();
		for (let i = 0; i < 12; i++) for (let j = i + 1; j < 12; j++) {
			const a = HELICOPTER_MOVES[i];
			const b = HELICOPTER_MOVES[j];
			const seq = [
				a,
				b,
				a,
				b,
				a,
				b
			];
			const perm = applySeqIdx(seq);
			if (!cornersFixed(perm)) continue;
			const moved = [];
			for (let o = 0; o < 4; o++) if (PETAL_ORBITS[o].some((idx) => perm[idx] !== idx)) moved.push(o);
			if (moved.length > 0) {
				const key = perm.join(",");
				if (!seenMacroPerm.has(key)) {
					seenMacroPerm.add(key);
					pureMacros.push({
						seq,
						len: 6,
						perm,
						moved
					});
				}
			}
		}
		for (let a = 0; a < 12; a++) for (let b = 0; b < 12; b++) {
			if (b === a) continue;
			for (let c = 0; c < 12; c++) {
				if (c === a || c === b) continue;
				const ma = HELICOPTER_MOVES[a];
				const mb = HELICOPTER_MOVES[b];
				const mc = HELICOPTER_MOVES[c];
				const seq = [
					ma,
					mb,
					ma,
					mc,
					ma,
					mb,
					ma,
					mc
				];
				const perm = applySeqIdx(seq);
				if (!cornersFixed(perm)) continue;
				const moved = [];
				for (let o = 0; o < 4; o++) if (PETAL_ORBITS[o].some((idx) => perm[idx] !== idx)) moved.push(o);
				if (moved.length === 1) {
					const key = perm.join(",");
					if (!seenMacroPerm.has(key)) {
						seenMacroPerm.add(key);
						pureMacros.push({
							seq,
							len: 8,
							perm,
							moved
						});
					}
				}
			}
		}
		pureMacros.sort((x, y) => x.len - y.len);
		const s6Perms = Array.from({ length: 720 }, (_, i) => decodeS6(i));
		const buildSingleOrbitDijkstra = (macros, o) => {
			const trans = macros.map((mac) => {
				const mOrb = getOrbitPermFromState(mac.perm, o);
				return Int16Array.from(s6Perms, (p) => encodeS6(mOrb.map((i) => p[i])));
			});
			const cost = (/* @__PURE__ */ new Int16Array(720)).fill(3e4);
			const prev = (/* @__PURE__ */ new Int32Array(720)).fill(-1);
			const macIdx = (/* @__PURE__ */ new Int16Array(720)).fill(-1);
			const buckets = Array.from({ length: 64 }, () => []);
			cost[0] = 0;
			buckets[0].push(0);
			for (let c = 0; c < buckets.length; c++) {
				const q = buckets[c];
				for (let h = 0; h < q.length; h++) {
					const id = q[h];
					if (cost[id] !== c) continue;
					for (let mi = 0; mi < macros.length; mi++) {
						const nid = trans[mi][id];
						const nc = c + macros[mi].len;
						if (nc < cost[nid] && nc < buckets.length) {
							cost[nid] = nc;
							prev[nid] = id;
							macIdx[nid] = mi;
							buckets[nc].push(nid);
						}
					}
				}
			}
			return {
				prev,
				macIdx,
				cost,
				macros
			};
		};
		const m0 = pureMacros.filter((m) => m.moved.includes(0));
		const m1 = pureMacros.filter((m) => m.moved.includes(1) && !m.moved.includes(0));
		const m23 = pureMacros.filter((m) => !m.moved.includes(0) && !m.moved.includes(1));
		const r0 = buildSingleOrbitDijkstra(m0, 0);
		const r1 = buildSingleOrbitDijkstra(m1, 1);
		const trans2 = m23.map((mac) => {
			const mOrb = getOrbitPermFromState(mac.perm, 2);
			return Int16Array.from(s6Perms, (p) => encodeS6(mOrb.map((i) => p[i])));
		});
		const trans3 = m23.map((mac) => {
			const mOrb = getOrbitPermFromState(mac.perm, 3);
			return Int16Array.from(s6Perms, (p) => encodeS6(mOrb.map((i) => p[i])));
		});
		const N23 = 518400;
		const cost23 = new Uint8Array(N23).fill(255);
		const prev23 = new Int32Array(N23).fill(-1);
		const mac23 = new Int8Array(N23).fill(-1);
		const buckets23 = Array.from({ length: 90 }, () => []);
		cost23[0] = 0;
		buckets23[0].push(0);
		for (let c = 0; c < buckets23.length; c++) {
			const q = buckets23[c];
			for (let h = 0; h < q.length; h++) {
				const stId = q[h];
				if (cost23[stId] !== c) continue;
				const id2 = Math.floor(stId / 720);
				const id3 = stId % 720;
				for (let mi = 0; mi < m23.length; mi++) {
					const nid = trans2[mi][id2] * 720 + trans3[mi][id3];
					const nc = c + m23[mi].len;
					if (nc < cost23[nid] && nc < buckets23.length) {
						cost23[nid] = nc;
						prev23[nid] = stId;
						mac23[nid] = mi;
						buckets23[nc].push(nid);
					}
				}
			}
		}
		cachedTables = {
			moveCp,
			moveCo,
			distD,
			distU,
			r0,
			r1,
			m23,
			cost23,
			prev23,
			mac23
		};
		return cachedTables;
	}
	function stickersToIdxState(stickers, val) {
		const st = new Array(48);
		const cp = val.cp;
		const co = val.co;
		for (let c = 0; c < 8; c++) {
			const slot = CORNER_SLOTS[c];
			const targetCorner = CORNER_SLOTS[cp[c]];
			const ori = co[c];
			st[slot[0]] = targetCorner[ori];
			st[slot[1]] = targetCorner[(ori + 1) % 3];
			st[slot[2]] = targetCorner[(ori + 2) % 3];
		}
		for (let o = 0; o < 4; o++) {
			const orb = PETAL_ORBITS[o];
			const perm = val.petalOrbs[o];
			for (let k = 0; k < 6; k++) st[orb[k]] = PETAL_ORBITS[o][perm[k]];
		}
		return st;
	}
	function solveHelicopterPhasedFromStickers(stickers) {
		if (isSolvedHelicopter(stickers)) return {
			moves: [],
			phases: []
		};
		const val = validateHelicopterState(stickers);
		if (!val.valid) throw new Error(val.error ?? "Invalid Helicopter Cube state.");
		const tables = getSolverTables$1();
		let st = stickersToIdxState(stickers, val);
		const applyIdxMove = (cur, mIdx) => {
			const p = MOVE_PERMS$1[HELICOPTER_MOVES[mIdx]];
			const nst = new Array(48);
			for (let i = 0; i < 48; i++) nst[i] = cur[p[i]];
			return nst;
		};
		const applyIdxSeqInv = (cur, seq) => {
			let s = cur;
			for (let i = seq.length - 1; i >= 0; i--) {
				const p = MOVE_PERMS$1[seq[i]];
				const nst = new Array(48);
				for (let k = 0; k < 48; k++) nst[k] = s[p[k]];
				s = nst;
			}
			return s;
		};
		const getCornerState = (s) => {
			const cp = CORNER_SLOTS.map((sl) => CORNER_SLOTS.findIndex((x) => x.includes(s[sl[0]])));
			return {
				cp,
				co: CORNER_SLOTS.map((sl, i) => CORNER_SLOTS[cp[i]].indexOf(s[sl[0]]))
			};
		};
		const petalScore = (s) => {
			const c0 = tables.r0.cost[encodeS6(getOrbitPermFromState(s, 0))];
			const c1 = tables.r1.cost[encodeS6(getOrbitPermFromState(s, 1))];
			const c23 = tables.cost23[encodeS6(getOrbitPermFromState(s, 2)) * 720 + encodeS6(getOrbitPermFromState(s, 3))];
			return c0 + c1 + c23;
		};
		const stage1Moves = [];
		const stage2Moves = [];
		const stage3Moves = [];
		let guard = 0;
		while (guard++ < 25) {
			const { cp, co } = getCornerState(st);
			const id = encodeD(cp, co);
			const d = tables.distD[id];
			if (d <= 0) break;
			let bestNext = null;
			let bestMove = null;
			let bestScore = 1e400;
			for (let m = 0; m < 12; m++) {
				const nst = applyIdxMove(st, m);
				const { cp: ncp, co: nco } = getCornerState(nst);
				if (tables.distD[encodeD(ncp, nco)] === d - 1) {
					const score = (d === 1 ? tables.distU[encodeU(ncp, nco)] * 4 : 0) + petalScore(nst);
					if (score < bestScore) {
						bestScore = score;
						bestNext = nst;
						bestMove = HELICOPTER_MOVES[m];
					}
				}
			}
			if (!bestNext || !bestMove) break;
			st = bestNext;
			stage1Moves.push(bestMove);
		}
		while (guard++ < 50) {
			const { cp, co } = getCornerState(st);
			const id = encodeU(cp, co);
			const d = tables.distU[id];
			if (d <= 0) break;
			let bestNext = null;
			let bestMove = null;
			let bestScore = 1e400;
			for (let m = 0; m < 4; m++) {
				const nst = applyIdxMove(st, m);
				const { cp: ncp, co: nco } = getCornerState(nst);
				if (tables.distU[encodeU(ncp, nco)] === d - 1) {
					const score = petalScore(nst);
					if (score < bestScore) {
						bestScore = score;
						bestNext = nst;
						bestMove = HELICOPTER_MOVES[m];
					}
				}
			}
			if (!bestNext || !bestMove) break;
			st = bestNext;
			stage2Moves.push(bestMove);
		}
		const applySeqInvPush = (seq) => {
			for (let i = seq.length - 1; i >= 0; i--) {
				const m = seq[i];
				const p = MOVE_PERMS$1[m];
				const nst = new Array(48);
				for (let k = 0; k < 48; k++) nst[k] = st[p[k]];
				st = nst;
				stage3Moves.push(m);
			}
		};
		let cur0 = encodeS6(getOrbitPermFromState(st, 0));
		while (cur0 !== 0) {
			const c0 = tables.r0.cost[cur0];
			let bestSeq = null;
			let bestScore = 1e400;
			for (const mac of tables.r0.macros) {
				if (mac.len > c0) continue;
				const candSt = applyIdxSeqInv(st, mac.seq);
				const n0 = encodeS6(getOrbitPermFromState(candSt, 0));
				if (tables.r0.cost[n0] + mac.len === c0) {
					const c1 = tables.r1.cost[encodeS6(getOrbitPermFromState(candSt, 1))];
					const c23 = tables.cost23[encodeS6(getOrbitPermFromState(candSt, 2)) * 720 + encodeS6(getOrbitPermFromState(candSt, 3))];
					const cancel = stage3Moves.length > 0 && stage3Moves[stage3Moves.length - 1] === mac.seq[mac.seq.length - 1] ? -2 : 0;
					const score = c1 + c23 + cancel;
					if (score < bestScore) {
						bestScore = score;
						bestSeq = mac.seq;
					}
				}
			}
			if (bestSeq) {
				applySeqInvPush(bestSeq);
				cur0 = encodeS6(getOrbitPermFromState(st, 0));
			} else {
				const mi = tables.r0.macIdx[cur0];
				if (mi === -1) break;
				applySeqInvPush(tables.r0.macros[mi].seq);
				cur0 = tables.r0.prev[cur0];
			}
		}
		let cur1 = encodeS6(getOrbitPermFromState(st, 1));
		while (cur1 !== 0) {
			const c1 = tables.r1.cost[cur1];
			let bestSeq = null;
			let bestScore = 1e400;
			for (const mac of tables.r1.macros) {
				if (mac.len > c1) continue;
				const candSt = applyIdxSeqInv(st, mac.seq);
				const n1 = encodeS6(getOrbitPermFromState(candSt, 1));
				if (tables.r1.cost[n1] + mac.len === c1) {
					const score = tables.cost23[encodeS6(getOrbitPermFromState(candSt, 2)) * 720 + encodeS6(getOrbitPermFromState(candSt, 3))] + (stage3Moves.length > 0 && stage3Moves[stage3Moves.length - 1] === mac.seq[mac.seq.length - 1] ? -2 : 0);
					if (score < bestScore) {
						bestScore = score;
						bestSeq = mac.seq;
					}
				}
			}
			if (bestSeq) {
				applySeqInvPush(bestSeq);
				cur1 = encodeS6(getOrbitPermFromState(st, 1));
			} else {
				const mi = tables.r1.macIdx[cur1];
				if (mi === -1) break;
				applySeqInvPush(tables.r1.macros[mi].seq);
				cur1 = tables.r1.prev[cur1];
			}
		}
		let cur23 = encodeS6(getOrbitPermFromState(st, 2)) * 720 + encodeS6(getOrbitPermFromState(st, 3));
		while (cur23 !== 0) {
			const mi = tables.mac23[cur23];
			if (mi === -1) break;
			applySeqInvPush(tables.m23[mi].seq);
			cur23 = tables.prev23[cur23];
		}
		return buildPhasedSolution([
			{
				name: "Bottom Corners",
				moves: stage1Moves
			},
			{
				name: "Top Corners",
				moves: stage2Moves
			},
			{
				name: "Center Petals",
				moves: stage3Moves
			}
		], simplifyHelicopterMoves);
	}
	// src/cube/megaminx.ts
	const MEGAMINX_FACE_ORDER = [
		"U",
		"F",
		"R",
		"BR",
		"BL",
		"L",
		"DL",
		"DR",
		"DBR",
		"DB",
		"DBL",
		"D"
	];
	const MEGAMINX_PALETTE = {
		U: {
			nameVi: "White",
			hex: "#FFFFFF",
			borderHex: "#CBD5E1",
			textOnColor: "#0F172A"
		},
		F: {
			nameVi: "Green",
			hex: "#16A34A",
			borderHex: "#15803D",
			textOnColor: "#FFFFFF"
		},
		R: {
			nameVi: "Red",
			hex: "#DC2626",
			borderHex: "#B91C1C",
			textOnColor: "#FFFFFF"
		},
		BR: {
			nameVi: "Blue",
			hex: "#2563EB",
			borderHex: "#1D4ED8",
			textOnColor: "#FFFFFF"
		},
		BL: {
			nameVi: "Yellow",
			hex: "#FACC15",
			borderHex: "#CA8A04",
			textOnColor: "#0F172A"
		},
		L: {
			nameVi: "Purple",
			hex: "#9333EA",
			borderHex: "#7E22CE",
			textOnColor: "#FFFFFF"
		},
		DL: {
			nameVi: "Cyan",
			hex: "#06B6D4",
			borderHex: "#0E7490",
			textOnColor: "#FFFFFF"
		},
		DR: {
			nameVi: "Orange",
			hex: "#F97316",
			borderHex: "#C2410C",
			textOnColor: "#FFFFFF"
		},
		DBR: {
			nameVi: "Pink",
			hex: "#EC4899",
			borderHex: "#BE185D",
			textOnColor: "#FFFFFF"
		},
		DB: {
			nameVi: "Lime",
			hex: "#84CC16",
			borderHex: "#4D7C0F",
			textOnColor: "#0F172A"
		},
		DBL: {
			nameVi: "Cream",
			hex: "#FDE68A",
			borderHex: "#D97706",
			textOnColor: "#0F172A"
		},
		D: {
			nameVi: "Gray",
			hex: "#64748B",
			borderHex: "#475569",
			textOnColor: "#FFFFFF"
		}
	};
	new Set(Array.from({ length: 12 }, (_, f) => f * 11 + 10));
	const MEGAMINX_CUT_FRACTION = .54;
	const vAdd = (a, b) => ({
		x: a.x + b.x,
		y: a.y + b.y,
		z: a.z + b.z
	});
	const vSub = (a, b) => ({
		x: a.x - b.x,
		y: a.y - b.y,
		z: a.z - b.z
	});
	const vScale = (a, s) => ({
		x: a.x * s,
		y: a.y * s,
		z: a.z * s
	});
	const vDot = (a, b) => a.x * b.x + a.y * b.y + a.z * b.z;
	const vCross = (a, b) => ({
		x: a.y * b.z - a.z * b.y,
		y: a.z * b.x - a.x * b.z,
		z: a.x * b.y - a.y * b.x
	});
	const vNorm = (a) => {
		const len = Math.hypot(a.x, a.y, a.z) || 1;
		return {
			x: a.x / len,
			y: a.y / len,
			z: a.z / len
		};
	};
	const vDist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);
	function rotateAroundAxis(p, axis, angleRad) {
		const k = vNorm(axis);
		const cos = Math.cos(angleRad);
		const sin = Math.sin(angleRad);
		const kCrossP = vCross(k, p);
		const kDotP = vDot(k, p);
		return {
			x: p.x * cos + kCrossP.x * sin + k.x * kDotP * (1 - cos),
			y: p.y * cos + kCrossP.y * sin + k.y * kDotP * (1 - cos),
			z: p.z * cos + kCrossP.z * sin + k.z * kDotP * (1 - cos)
		};
	}
	const SQRT5 = Math.sqrt(5);
	const C_TILT = 1 / SQRT5;
	const S_TILT = 2 / SQRT5;
	function sideNormal(phiDeg, ySign) {
		const rad = phiDeg * Math.PI / 180;
		return {
			x: S_TILT * Math.sin(rad),
			y: ySign * C_TILT,
			z: S_TILT * Math.cos(rad)
		};
	}
	const MEGAMINX_FACE_NORMALS = {
		U: {
			x: 0,
			y: 1,
			z: 0
		},
		F: sideNormal(0, 1),
		R: sideNormal(72, 1),
		BR: sideNormal(144, 1),
		BL: sideNormal(216, 1),
		L: sideNormal(288, 1),
		DL: sideNormal(324, -1),
		DR: sideNormal(36, -1),
		DBR: sideNormal(108, -1),
		DB: sideNormal(180, -1),
		DBL: sideNormal(252, -1),
		D: {
			x: 0,
			y: -1,
			z: 0
		}
	};
	const MEGAMINX_FACE_BASES = (() => {
		const bases = {};
		const worldY = {
			x: 0,
			y: 1,
			z: 0
		};
		for (const face of MEGAMINX_FACE_ORDER) {
			const n = MEGAMINX_FACE_NORMALS[face];
			if (face === "U") bases[face] = {
				right: {
					x: 1,
					y: 0,
					z: 0
				},
				up: {
					x: 0,
					y: 0,
					z: -1
				}
			};
			else if (face === "D") bases[face] = {
				right: {
					x: 1,
					y: 0,
					z: 0
				},
				up: {
					x: 0,
					y: 0,
					z: 1
				}
			};
			else {
				const right = vNorm(vCross(worldY, n));
				bases[face] = {
					right,
					up: vNorm(vCross(n, right))
				};
			}
		}
		return bases;
	})();
	function solve3Planes(n1, d1, n2, d2, n3, d3) {
		const c23 = vCross(n2, n3);
		const det = vDot(n1, c23);
		if (Math.abs(det) < 1e-8) return null;
		const c31 = vCross(n3, n1);
		const c12 = vCross(n1, n2);
		return vScale(vAdd(vScale(c23, d1), vAdd(vScale(c31, d2), vScale(c12, d3))), 1 / det);
	}
	const MEGAMINX_FACE_GEOMETRY = (() => {
		const adjMap = {};
		for (const f1 of MEGAMINX_FACE_ORDER) adjMap[f1] = MEGAMINX_FACE_ORDER.filter((f2) => f2 !== f1 && Math.abs(vDot(MEGAMINX_FACE_NORMALS[f1], MEGAMINX_FACE_NORMALS[f2]) - C_TILT) < 1e-4);
		Math.tan(Math.acos(C_TILT) / 2) * 1;
		const result = {};
		for (const face of MEGAMINX_FACE_ORDER) {
			const n = MEGAMINX_FACE_NORMALS[face];
			const { right, up } = MEGAMINX_FACE_BASES[face];
			const nbrEntries = adjMap[face].map((nbr) => {
				const n2 = MEGAMINX_FACE_NORMALS[nbr];
				const rel = vSub(n2, vScale(n, vDot(n2, n)));
				const rx = vDot(rel, right);
				const ry = vDot(rel, up);
				let cwRank = Math.PI / 2 - Math.atan2(ry, rx);
				if (cwRank < -1e-6) cwRank += Math.PI * 2;
				return {
					nbr,
					cwRank,
					rx,
					ry
				};
			});
			nbrEntries.sort((a, b) => a.cwRank - b.cwRank);
			const neighborsCW = nbrEntries.map((e) => e.nbr);
			const rawVerts = [];
			for (let i = 0; i < 5; i++) {
				const fA = neighborsCW[i];
				const fB = neighborsCW[(i + 1) % 5];
				const p = solve3Planes(n, 1, MEGAMINX_FACE_NORMALS[fA], 1, MEGAMINX_FACE_NORMALS[fB], 1);
				const rel = vSub(p, n);
				const x = vDot(rel, right);
				const y = vDot(rel, up);
				let cwRank = Math.PI / 2 + .01 - Math.atan2(y, x);
				if (cwRank < 0) cwRank += Math.PI * 2;
				rawVerts.push({
					p,
					x,
					y,
					cwRank
				});
			}
			rawVerts.sort((a, b) => a.cwRank - b.cwRank);
			const vertices3D = rawVerts.map((rv) => rv.p);
			const vertices2D = rawVerts.map((rv) => [rv.x, rv.y]);
			const alignedNeighborsCW = [];
			for (let i = 0; i < 5; i++) {
				const v0 = vertices3D[i];
				const v1 = vertices3D[(i + 1) % 5];
				const mid = vScale(vAdd(v0, v1), .5);
				let bestNbr = neighborsCW[0];
				let bestDot = -1e400;
				for (const cand of neighborsCW) {
					const d = vDot(MEGAMINX_FACE_NORMALS[cand], mid);
					if (d > bestDot) {
						bestDot = d;
						bestNbr = cand;
					}
				}
				alignedNeighborsCW.push(bestNbr);
			}
			const P = vertices2D;
			const apothem = Math.hypot((P[0][0] + P[1][0]) / 2, (P[0][1] + P[1][1]) / 2);
			const dCut = apothem * MEGAMINX_CUT_FRACTION;
			const edgeOutNormals = [];
			for (let i = 0; i < 5; i++) {
				const mx = (P[i][0] + P[(i + 1) % 5][0]) / 2;
				const my = (P[i][1] + P[(i + 1) % 5][1]) / 2;
				const len = Math.hypot(mx, my) || 1;
				edgeOutNormals.push([mx / len, my / len]);
			}
			const intersectLines2D = (n1, c1, n2, c2) => {
				const det = n1[0] * n2[1] - n1[1] * n2[0];
				return [(c1 * n2[1] - c2 * n1[1]) / det, (n1[0] * c2 - n2[0] * c1) / det];
			};
			const Q = [];
			const A = [];
			const B = [];
			for (let i = 0; i < 5; i++) {
				const prev = (i + 4) % 5;
				const next = (i + 1) % 5;
				Q.push(intersectLines2D(edgeOutNormals[prev], dCut, edgeOutNormals[i], dCut));
				A.push(intersectLines2D(edgeOutNormals[prev], dCut, edgeOutNormals[i], apothem));
				B.push(intersectLines2D(edgeOutNormals[next], dCut, edgeOutNormals[i], apothem));
			}
			const stickerPolygons2D = [];
			for (let i = 0; i < 5; i++) {
				const prev = (i + 4) % 5;
				stickerPolygons2D.push([
					P[i],
					A[i],
					Q[i],
					B[prev]
				]);
			}
			for (let i = 0; i < 5; i++) {
				const next = (i + 1) % 5;
				stickerPolygons2D.push([
					Q[i],
					A[i],
					B[i],
					Q[next]
				]);
			}
			stickerPolygons2D.push([
				Q[0],
				Q[1],
				Q[2],
				Q[3],
				Q[4]
			]);
			result[face] = {
				face,
				normal: n,
				right,
				up,
				vertices3D,
				vertices2D,
				neighborsCW: alignedNeighborsCW,
				stickerPolygons2D,
				stickerCentroids3D: stickerPolygons2D.map((poly) => {
					let cx = 0;
					let cy = 0;
					for (const [px, py] of poly) {
						cx += px;
						cy += py;
					}
					cx /= poly.length;
					cy /= poly.length;
					return vAdd(n, vAdd(vScale(right, cx), vScale(up, cy)));
				})
			};
		}
		return result;
	})();
	const MEGAMINX_STICKER_CENTROIDS = (() => {
		const list = [];
		for (const face of MEGAMINX_FACE_ORDER) list.push(...MEGAMINX_FACE_GEOMETRY[face].stickerCentroids3D);
		return list;
	})();
	const MEGAMINX_ALL_STICKERS_COUNT = 132;
	function buildCWPermutationForFace(face) {
		const normal = MEGAMINX_FACE_NORMALS[face];
		const layerIndices = [];
		for (let i = 0; i < MEGAMINX_ALL_STICKERS_COUNT; i++) if (vDot(normal, MEGAMINX_STICKER_CENTROIDS[i]) > .68) layerIndices.push(i);
		if (layerIndices.length !== 26) throw new Error(`Expected 26 stickers in layer ${face}, got ${layerIndices.length}`);
		const perm = Array.from({ length: MEGAMINX_ALL_STICKERS_COUNT }, (_, i) => i);
		const angleCW = -2 * Math.PI / 5;
		for (const src of layerIndices) {
			const rotated = rotateAroundAxis(MEGAMINX_STICKER_CENTROIDS[src], normal, angleCW);
			let bestDest = -1;
			let bestDist = 1e400;
			for (const cand of layerIndices) {
				const d = vDist(rotated, MEGAMINX_STICKER_CENTROIDS[cand]);
				if (d < bestDist) {
					bestDist = d;
					bestDest = cand;
				}
			}
			if (bestDest < 0 || bestDist > .15) throw new Error(`Failed mapping rotated sticker ${src} on face ${face} (dist=${bestDist})`);
			perm[bestDest] = src;
		}
		return perm;
	}
	function composePerm(p1, p2) {
		const out = new Array(p1.length);
		for (let i = 0; i < p1.length; i++) out[i] = p1[p2[i]];
		return out;
	}
	const MOVE_PERMS = (() => {
		const perms = {};
		for (const face of MEGAMINX_FACE_ORDER) {
			const p1 = buildCWPermutationForFace(face);
			const p2 = composePerm(p1, p1);
			const p3 = composePerm(p2, p1);
			const p4 = composePerm(p3, p1);
			perms[face] = p1;
			perms[`${face}2`] = p2;
			perms[`${face}2'`] = p3;
			perms[`${face}'`] = p4;
		}
		return perms;
	})();
	const ALL_MEGAMINX_MOVES = Object.keys(MOVE_PERMS);
	function createSolvedMegaminx() {
		const arr = [];
		for (const face of MEGAMINX_FACE_ORDER) for (let i = 0; i < 11; i++) arr.push(face);
		return arr;
	}
	function isSolvedMegaminx(stickers) {
		if (stickers.length !== 132) return false;
		for (let f = 0; f < 12; f++) {
			const col = stickers[f * 11 + 10];
			if (col === "X") return false;
			for (let k = 0; k < 11; k++) if (stickers[f * 11 + k] !== col) return false;
		}
		return true;
	}
	function applyMoveMegaminx(stickers, move) {
		const perm = MOVE_PERMS[move];
		if (!perm) return stickers;
		const out = new Array(132);
		for (let i = 0; i < 132; i++) out[i] = stickers[perm[i]];
		return out;
	}
	function invertMegaminxMove(move) {
		if (move.endsWith("2'")) return move.slice(0, -1);
		if (move.endsWith("2")) return `${move}'`;
		if (move.endsWith("'")) return move.slice(0, -1);
		return `${move}'`;
	}
	const MEGAMINX_TOPOLOGY = (() => {
		const edgeStickers = [];
		const cornerStickers = [];
		for (let f = 0; f < 12; f++) {
			const face = MEGAMINX_FACE_ORDER[f];
			const base = f * 11;
			for (let k = 0; k < 5; k++) cornerStickers.push({
				idx: base + k,
				face,
				p: MEGAMINX_STICKER_CENTROIDS[base + k]
			});
			for (let k = 5; k < 10; k++) edgeStickers.push({
				idx: base + k,
				face,
				p: MEGAMINX_STICKER_CENTROIDS[base + k]
			});
		}
		const edges = [];
		const edgeUsed = /* @__PURE__ */ new Set();
		for (let i = 0; i < edgeStickers.length; i++) {
			if (edgeUsed.has(i)) continue;
			let bestJ = -1;
			let bestD = 1e400;
			for (let j = i + 1; j < edgeStickers.length; j++) {
				if (edgeUsed.has(j)) continue;
				const d = vDist(edgeStickers[i].p, edgeStickers[j].p);
				if (d < bestD) {
					bestD = d;
					bestJ = j;
				}
			}
			edgeUsed.add(i);
			edgeUsed.add(bestJ);
			edges.push([edgeStickers[i].idx, edgeStickers[bestJ].idx]);
		}
		edges.sort((a, b) => {
			return (MEGAMINX_STICKER_CENTROIDS[a[0]].y + MEGAMINX_STICKER_CENTROIDS[a[1]].y) / 2 - (MEGAMINX_STICKER_CENTROIDS[b[0]].y + MEGAMINX_STICKER_CENTROIDS[b[1]].y) / 2;
		});
		const corners = [];
		const cornerUsed = /* @__PURE__ */ new Set();
		for (let i = 0; i < cornerStickers.length; i++) {
			if (cornerUsed.has(i)) continue;
			const dists = [];
			for (let j = i + 1; j < cornerStickers.length; j++) if (!cornerUsed.has(j)) dists.push({
				j,
				d: vDist(cornerStickers[i].p, cornerStickers[j].p)
			});
			dists.sort((a, b) => a.d - b.d);
			const j1 = dists[0].j;
			const j2 = dists[1].j;
			cornerUsed.add(i);
			cornerUsed.add(j1);
			cornerUsed.add(j2);
			const sA = cornerStickers[i];
			const sB = cornerStickers[j1];
			const sC = cornerStickers[j2];
			const center = vAdd(sA.p, vAdd(sB.p, sC.p));
			const cross = vCross(vSub(sB.p, sA.p), vSub(sC.p, sA.p));
			const triple = vDot(cross, center) < 0 ? [
				sA.idx,
				sB.idx,
				sC.idx
			] : [
				sA.idx,
				sC.idx,
				sB.idx
			];
			corners.push(triple);
		}
		corners.sort((a, b) => {
			return (MEGAMINX_STICKER_CENTROIDS[a[0]].y + MEGAMINX_STICKER_CENTROIDS[a[1]].y + MEGAMINX_STICKER_CENTROIDS[a[2]].y) / 3 - (MEGAMINX_STICKER_CENTROIDS[b[0]].y + MEGAMINX_STICKER_CENTROIDS[b[1]].y + MEGAMINX_STICKER_CENTROIDS[b[2]].y) / 3;
		});
		if (edges.length !== 30 || corners.length !== 20) throw new Error(`Invalid topology: ${edges.length} edges, ${corners.length} corners`);
		return {
			edges,
			corners,
			edgeColors: edges.map(([a, b]) => [MEGAMINX_FACE_ORDER[Math.floor(a / 11)], MEGAMINX_FACE_ORDER[Math.floor(b / 11)]]),
			cornerColors: corners.map(([a, b, c]) => [
				MEGAMINX_FACE_ORDER[Math.floor(a / 11)],
				MEGAMINX_FACE_ORDER[Math.floor(b / 11)],
				MEGAMINX_FACE_ORDER[Math.floor(c / 11)]
			])
		};
	})();
	const PIECE_MOVE_EFFECTS = (() => {
		const { edges, corners, edgeColors, cornerColors } = MEGAMINX_TOPOLOGY;
		const edgeIndexMap = /* @__PURE__ */ new Map();
		for (let i = 0; i < 30; i++) {
			const [a, b] = edgeColors[i];
			edgeIndexMap.set(`${a}|${b}`, i);
			edgeIndexMap.set(`${b}|${a}`, i);
		}
		const cornerKey = (a, b, c) => [
			a,
			b,
			c
		].sort().join("|");
		const cornerIndexMap = /* @__PURE__ */ new Map();
		for (let i = 0; i < 20; i++) {
			const [a, b, c] = cornerColors[i];
			cornerIndexMap.set(cornerKey(a, b, c), i);
		}
		const effects = {};
		const solved = createSolvedMegaminx();
		for (const move of ALL_MEGAMINX_MOVES) {
			const after = applyMoveMegaminx(solved, move);
			const ep = /* @__PURE__ */ new Int8Array(30);
			const eo = /* @__PURE__ */ new Int8Array(30);
			const cp = /* @__PURE__ */ new Int8Array(20);
			const co = /* @__PURE__ */ new Int8Array(20);
			for (let slot = 0; slot < 30; slot++) {
				const c0 = after[edges[slot][0]];
				const c1 = after[edges[slot][1]];
				const pieceId = edgeIndexMap.get(`${c0}|${c1}`);
				ep[slot] = pieceId;
				eo[slot] = c0 === edgeColors[pieceId][0] ? 0 : 1;
			}
			for (let slot = 0; slot < 20; slot++) {
				const c0 = after[corners[slot][0]];
				const c1 = after[corners[slot][1]];
				const c2 = after[corners[slot][2]];
				const pieceId = cornerIndexMap.get(cornerKey(c0, c1, c2));
				cp[slot] = pieceId;
				const ref0 = cornerColors[pieceId][0];
				if (c0 === ref0) co[slot] = 0;
				else if (c1 === ref0) co[slot] = 1;
				else co[slot] = 2;
			}
			effects[move] = {
				ep,
				eo,
				cp,
				co
			};
		}
		return effects;
	})();
	function clonePieceState(s) {
		return {
			ep: new Int8Array(s.ep),
			eo: new Int8Array(s.eo),
			cp: new Int8Array(s.cp),
			co: new Int8Array(s.co)
		};
	}
	function applyPieceMoveInPlace(s, move) {
		const m = PIECE_MOVE_EFFECTS[move];
		const newEp = /* @__PURE__ */ new Int8Array(30);
		const newEo = /* @__PURE__ */ new Int8Array(30);
		const newCp = /* @__PURE__ */ new Int8Array(20);
		const newCo = /* @__PURE__ */ new Int8Array(20);
		for (let i = 0; i < 30; i++) {
			const src = m.ep[i];
			newEp[i] = s.ep[src];
			newEo[i] = s.eo[src] ^ m.eo[i];
		}
		for (let i = 0; i < 20; i++) {
			const src = m.cp[i];
			newCp[i] = s.cp[src];
			newCo[i] = (s.co[src] + m.co[i]) % 3;
		}
		s.ep.set(newEp);
		s.eo.set(newEo);
		s.cp.set(newCp);
		s.co.set(newCo);
	}
	function applySeqInPlace(s, moves) {
		for (const m of moves) applyPieceMoveInPlace(s, m);
	}
	function permParity(arr) {
		const seen = new Uint8Array(arr.length);
		let parity = 0;
		for (let i = 0; i < arr.length; i++) {
			if (seen[i]) continue;
			let len = 0;
			let cur = i;
			while (!seen[cur]) {
				seen[cur] = 1;
				cur = arr[cur];
				len++;
			}
			if (len > 1) parity ^= len - 1 & 1;
		}
		return parity;
	}
	function validateMegaminxState(stickers) {
		if (stickers.length !== 132) return {
			valid: false,
			error: "Megaminx must have exactly 132 stickers."
		};
		if (stickers.some((c) => c === "X")) return {
			valid: false,
			error: "Some stickers are still uncolored. Please fill all 132 stickers across the 12 faces."
		};
		const centerColorToCanonical = /* @__PURE__ */ new Map();
		for (let f = 0; f < 12; f++) {
			const rawCol = stickers[f * 11 + 10];
			if (centerColorToCanonical.has(rawCol)) return {
				valid: false,
				error: "All 12 pentagonal center stickers must have 12 distinct colors."
			};
			centerColorToCanonical.set(rawCol, MEGAMINX_FACE_ORDER[f]);
		}
		const counts = /* @__PURE__ */ new Map();
		for (const raw of stickers) {
			const c = raw;
			counts.set(c, (counts.get(c) ?? 0) + 1);
		}
		for (const face of MEGAMINX_FACE_ORDER) {
			const n = counts.get(face) ?? 0;
			if (n !== 11) return {
				valid: false,
				error: `${MEGAMINX_PALETTE[face].nameVi} currently has ${n}/11 stickers (each color must have exactly 11).`
			};
		}
		const norm = stickers.map((c) => centerColorToCanonical.get(c));
		const { edges, corners, edgeColors, cornerColors } = MEGAMINX_TOPOLOGY;
		const ep = /* @__PURE__ */ new Int8Array(30);
		const eo = /* @__PURE__ */ new Int8Array(30);
		const edgeUsed = /* @__PURE__ */ new Uint8Array(30);
		const edgeLookup = /* @__PURE__ */ new Map();
		for (let i = 0; i < 30; i++) {
			const [a, b] = edgeColors[i];
			edgeLookup.set(`${a}|${b}`, i);
			edgeLookup.set(`${b}|${a}`, i);
		}
		let edgeFlipSum = 0;
		for (let slot = 0; slot < 30; slot++) {
			const c0 = norm[edges[slot][0]];
			const c1 = norm[edges[slot][1]];
			if (c0 === c1) return {
				valid: false,
				error: "Detected an edge piece with two identical colors — impossible on a Megaminx."
			};
			const pieceId = edgeLookup.get(`${c0}|${c1}`);
			if (pieceId === void 0) return {
				valid: false,
				error: `Edge (${MEGAMINX_PALETTE[c0].nameVi} – ${MEGAMINX_PALETTE[c1].nameVi}) does not exist on this Megaminx.`
			};
			if (edgeUsed[pieceId]) return {
				valid: false,
				error: `Duplicate edge (${MEGAMINX_PALETTE[c0].nameVi} – ${MEGAMINX_PALETTE[c1].nameVi}) detected.`
			};
			edgeUsed[pieceId] = 1;
			ep[slot] = pieceId;
			const flip = c0 === edgeColors[pieceId][0] ? 0 : 1;
			eo[slot] = flip;
			edgeFlipSum += flip;
		}
		if (edgeFlipSum % 2 !== 0) return {
			valid: false,
			error: "Edge parity error: One edge piece is flipped. Please recheck the stickers on that edge."
		};
		if (permParity(ep) !== 0) return {
			valid: false,
			error: "Edge permutation error: Two edges are swapped, making this Megaminx state unsolvable."
		};
		const cp = /* @__PURE__ */ new Int8Array(20);
		const co = /* @__PURE__ */ new Int8Array(20);
		const cornerUsed = /* @__PURE__ */ new Uint8Array(20);
		const cornerKey = (a, b, c) => [
			a,
			b,
			c
		].sort().join("|");
		const cornerLookup = /* @__PURE__ */ new Map();
		for (let i = 0; i < 20; i++) {
			const [a, b, c] = cornerColors[i];
			cornerLookup.set(cornerKey(a, b, c), i);
		}
		let cornerTwistSum = 0;
		for (let slot = 0; slot < 20; slot++) {
			const c0 = norm[corners[slot][0]];
			const c1 = norm[corners[slot][1]];
			const c2 = norm[corners[slot][2]];
			const pieceId = cornerLookup.get(cornerKey(c0, c1, c2));
			if (pieceId === void 0) return {
				valid: false,
				error: "Detected a corner piece with an invalid 3-color combination."
			};
			if (cornerUsed[pieceId]) return {
				valid: false,
				error: "Duplicate corner piece detected. Please recheck your corner colors."
			};
			const [r0, r1, r2] = cornerColors[pieceId];
			const i0 = [
				c0,
				c1,
				c2
			].indexOf(r0);
			if (!([
				c0,
				c1,
				c2
			][(i0 + 1) % 3] === r1 && [
				c0,
				c1,
				c2
			][(i0 + 2) % 3] === r2)) return {
				valid: false,
				error: "A corner has its 3 colors arranged in reversed clockwise order — impossible on a physical Megaminx."
			};
			cornerUsed[pieceId] = 1;
			cp[slot] = pieceId;
			co[slot] = i0;
			cornerTwistSum += i0;
		}
		if (cornerTwistSum % 3 !== 0) return {
			valid: false,
			error: "Corner twist parity error: Total twist across all 20 corners is not divisible by 3."
		};
		if (permParity(cp) !== 0) return {
			valid: false,
			error: "Corner permutation error: Two corners are swapped, so it cannot be solved by face turns."
		};
		return {
			valid: true,
			pieceState: {
				ep,
				eo,
				cp,
				co
			}
		};
	}
	function simplifyMegaminxMoves(moves) {
		const powerOf = (m) => {
			if (m.endsWith("2'")) return {
				face: m.slice(0, -2),
				pow: 3
			};
			if (m.endsWith("2")) return {
				face: m.slice(0, -1),
				pow: 2
			};
			if (m.endsWith("'")) return {
				face: m.slice(0, -1),
				pow: 4
			};
			return {
				face: m,
				pow: 1
			};
		};
		const fromPow = (face, p) => {
			const r = (p % 5 + 5) % 5;
			if (r === 1) return face;
			if (r === 2) return `${face}2`;
			if (r === 3) return `${face}2'`;
			if (r === 4) return `${face}'`;
			return null;
		};
		const stack = [];
		for (const m of moves) {
			const cur = powerOf(m);
			if (stack.length > 0 && stack[stack.length - 1].face === cur.face) {
				const top = stack[stack.length - 1];
				top.pow = (top.pow + cur.pow) % 5;
				if (top.pow === 0) stack.pop();
			} else stack.push(cur);
		}
		const out = [];
		for (const item of stack) {
			const tok = fromPow(item.face, item.pow);
			if (tok) out.push(tok);
		}
		return out;
	}
	let cachedSolverTables = null;
	function opSignatureRaw(ep, eo, cp, co) {
		let s = "";
		for (let i = 0; i < 30; i++) {
			const e = ep[i];
			const o = eo[i];
			if (e !== i || o !== 0) s += String.fromCharCode(i, e << 1 | o);
		}
		s += "￿";
		for (let i = 0; i < 20; i++) {
			const c = cp[i];
			const o = co[i];
			if (c !== i || o !== 0) s += String.fromCharCode(i, c * 3 + o);
		}
		return s;
	}
	function opSignature(eff) {
		return opSignatureRaw(eff.ep, eff.eo, eff.cp, eff.co);
	}
	function buildTransitionTables(eff) {
		const eNext = /* @__PURE__ */ new Uint8Array(60);
		for (let dstSlot = 0; dstSlot < 30; dstSlot++) {
			const srcSlot = eff.ep[dstSlot];
			const flip = eff.eo[dstSlot];
			eNext[srcSlot << 1] = dstSlot << 1 | flip;
			eNext[srcSlot << 1 | 1] = dstSlot << 1 | 1 ^ flip;
		}
		const cNext = /* @__PURE__ */ new Uint8Array(60);
		for (let dstSlot = 0; dstSlot < 20; dstSlot++) {
			const srcSlot = eff.cp[dstSlot];
			const tw = eff.co[dstSlot];
			cNext[srcSlot * 3] = dstSlot * 3 + tw;
			cNext[srcSlot * 3 + 1] = dstSlot * 3 + (1 + tw) % 3;
			cNext[srcSlot * 3 + 2] = dstSlot * 3 + (2 + tw) % 3;
		}
		return {
			eNext,
			cNext
		};
	}
	function composeEffect(s, eff) {
		const ep = /* @__PURE__ */ new Int8Array(30);
		const eo = /* @__PURE__ */ new Int8Array(30);
		const cp = /* @__PURE__ */ new Int8Array(20);
		const co = /* @__PURE__ */ new Int8Array(20);
		for (let i = 0; i < 30; i++) {
			const src = eff.ep[i];
			ep[i] = s.ep[src];
			eo[i] = s.eo[src] ^ eff.eo[i];
		}
		for (let i = 0; i < 20; i++) {
			const src = eff.cp[i];
			cp[i] = s.cp[src];
			co[i] = (s.co[src] + eff.co[i]) % 3;
		}
		return {
			ep,
			eo,
			cp,
			co
		};
	}
	function getSolverTables() {
		if (cachedSolverTables) return cachedSolverTables;
		const isAdj = (f1, f2) => f1 !== f2 && Math.abs(vDot(MEGAMINX_FACE_NORMALS[f1], MEGAMINX_FACE_NORMALS[f2]) - C_TILT) < 1e-4;
		const mvIdx = /* @__PURE__ */ new Map();
		const mvFace = [];
		const mvInv = [];
		const mvEff = [];
		const mvENext = [];
		ALL_MEGAMINX_MOVES.forEach((mv, idx) => {
			mvIdx.set(mv, idx);
			const face = mv.replace(/['2]/g, "");
			mvFace.push(MEGAMINX_FACE_ORDER.indexOf(face));
			const e = PIECE_MOVE_EFFECTS[mv];
			const eff = {
				ep: e.ep,
				eo: e.eo,
				cp: e.cp,
				co: e.co
			};
			mvEff.push(eff);
			mvENext.push(buildTransitionTables(eff).eNext);
		});
		ALL_MEGAMINX_MOVES.forEach((mv, idx) => {
			mvInv[idx] = mvIdx.get(invertMegaminxMove(mv));
		});
		const tmpEpA = /* @__PURE__ */ new Int8Array(30);
		const tmpEoA = /* @__PURE__ */ new Int8Array(30);
		const tmpCpA = /* @__PURE__ */ new Int8Array(20);
		const tmpCoA = /* @__PURE__ */ new Int8Array(20);
		const tmpEpB = /* @__PURE__ */ new Int8Array(30);
		const tmpEoB = /* @__PURE__ */ new Int8Array(30);
		const tmpCpB = /* @__PURE__ */ new Int8Array(20);
		const tmpCoB = /* @__PURE__ */ new Int8Array(20);
		const applySeqEffScratch = (seq) => {
			for (let i = 0; i < 30; i++) {
				tmpEpA[i] = i;
				tmpEoA[i] = 0;
			}
			for (let i = 0; i < 20; i++) {
				tmpCpA[i] = i;
				tmpCoA[i] = 0;
			}
			for (let k = 0; k < seq.length; k++) {
				const m = PIECE_MOVE_EFFECTS[seq[k]];
				for (let i = 0; i < 30; i++) {
					const src = m.ep[i];
					tmpEpB[i] = tmpEpA[src];
					tmpEoB[i] = tmpEoA[src] ^ m.eo[i];
				}
				for (let i = 0; i < 20; i++) {
					const src = m.cp[i];
					tmpCpB[i] = tmpCpA[src];
					tmpCoB[i] = (tmpCoA[src] + m.co[i]) % 3;
				}
				tmpEpA.set(tmpEpB);
				tmpEoA.set(tmpEoB);
				tmpCpA.set(tmpCpB);
				tmpCoA.set(tmpCoB);
			}
		};
		const applySeqEff = (seq) => {
			applySeqEffScratch(seq);
			return {
				ep: new Int8Array(tmpEpA),
				eo: new Int8Array(tmpEoA),
				cp: new Int8Array(tmpCpA),
				co: new Int8Array(tmpCoA)
			};
		};
		const microOps = [];
		const seenOp = /* @__PURE__ */ new Set();
		const addOp = (seq, effPre, isPureC3 = false) => {
			const simp = simplifyMegaminxMoves(seq);
			if (simp.length === 0) return;
			let ep, eo, cp, co;
			if (effPre) {
				ep = effPre.ep;
				eo = effPre.eo;
				cp = effPre.cp;
				co = effPre.co;
			} else {
				applySeqEffScratch(simp);
				ep = tmpEpA;
				eo = tmpEoA;
				cp = tmpCpA;
				co = tmpCoA;
			}
			let maskE = 0;
			let maskC = 0;
			for (let i = 0; i < 30; i++) if (ep[i] !== i || eo[i] !== 0) maskE |= 1 << i;
			for (let i = 0; i < 20; i++) if (cp[i] !== i || co[i] !== 0) maskC |= 1 << i;
			if (maskE === 0 && maskC === 0) return;
			const sig = opSignatureRaw(ep, eo, cp, co);
			if (seenOp.has(sig)) return;
			seenOp.add(sig);
			const eff = effPre ?? {
				ep: new Int8Array(ep),
				eo: new Int8Array(eo),
				cp: new Int8Array(cp),
				co: new Int8Array(co)
			};
			const { eNext, cNext } = buildTransitionTables(eff);
			microOps.push({
				seq: simp,
				eff,
				maskE,
				maskC,
				len: simp.length,
				eNext,
				cNext,
				isPureC3
			});
		};
		for (const m of ALL_MEGAMINX_MOVES) addOp([m]);
		for (let ai = 0; ai < 48; ai++) {
			const mA = ALL_MEGAMINX_MOVES[ai];
			const mAi = ALL_MEGAMINX_MOVES[mvInv[ai]];
			const fA = MEGAMINX_FACE_ORDER[mvFace[ai]];
			for (let bi = 0; bi < 48; bi++) {
				if (!isAdj(fA, MEGAMINX_FACE_ORDER[mvFace[bi]])) continue;
				const eff = composeEffect(composeEffect(mvEff[ai], mvEff[bi]), mvEff[mvInv[ai]]);
				addOp([
					mA,
					ALL_MEGAMINX_MOVES[bi],
					mAi
				], eff);
			}
		}
		const sufs = [
			"",
			"'",
			"2",
			"2'"
		];
		for (const fA of MEGAMINX_FACE_ORDER) for (const fB of MEGAMINX_FACE_ORDER) {
			if (!isAdj(fA, fB)) continue;
			for (const sA of sufs) {
				const mA = `${fA}${sA}`;
				const mAi = invertMegaminxMove(mA);
				for (const sB of sufs) {
					const mB = `${fB}${sB}`;
					addOp([
						mA,
						mB,
						mAi,
						invertMegaminxMove(mB)
					]);
				}
			}
		}
		for (const fC of MEGAMINX_FACE_ORDER) for (const fA of MEGAMINX_FACE_ORDER) {
			if (!isAdj(fC, fA)) continue;
			for (const fB of MEGAMINX_FACE_ORDER) {
				if (!isAdj(fC, fB) || !isAdj(fA, fB)) continue;
				for (const sC of ["", "'"]) {
					const mC = `${fC}${sC}`;
					const mCi = invertMegaminxMove(mC);
					for (const sA of ["", "'"]) {
						const mA = `${fA}${sA}`;
						const mAi = invertMegaminxMove(mA);
						for (const sB of ["", "'"]) {
							const mB = `${fB}${sB}`;
							addOp([
								mCi,
								mAi,
								mC,
								mA,
								mC,
								mB,
								mCi,
								invertMegaminxMove(mB)
							]);
						}
					}
				}
			}
		}
		for (const fB of MEGAMINX_FACE_ORDER) for (const fA of MEGAMINX_FACE_ORDER) {
			if (!isAdj(fB, fA)) continue;
			for (const fC of MEGAMINX_FACE_ORDER) {
				if (!isAdj(fA, fC) || fC === fB || isAdj(fB, fC)) continue;
				for (const sA of ["", "'"]) {
					const mA = `${fA}${sA}`;
					const mAi = invertMegaminxMove(mA);
					for (const sC of sufs) {
						const mC = `${fC}${sC}`;
						const mCi = invertMegaminxMove(mC);
						for (const sB of sufs) {
							const mB = `${fB}${sB}`;
							addOp([
								mA,
								mC,
								mAi,
								mB,
								mA,
								mCi,
								mAi,
								invertMegaminxMove(mB)
							], void 0, true);
						}
					}
				}
			}
		}
		microOps.sort((a, b) => a.len - b.len);
		const shortOps3 = microOps.filter((op) => op.len <= 3);
		const shortOps8 = microOps.filter((op) => op.len <= 8 && !op.isPureC3);
		const opsByE = Array.from({ length: 60 }, () => []);
		const opsByC = Array.from({ length: 60 }, () => []);
		const pairOpsByE = Array.from({ length: 60 }, () => []);
		const pairOpsByC = Array.from({ length: 60 }, () => []);
		for (let i = 0; i < microOps.length; i++) {
			const op = microOps[i];
			for (let ek = 0; ek < 60; ek++) if (op.eNext[ek] !== ek) {
				opsByE[ek].push(op);
				if (!op.isPureC3) pairOpsByE[ek].push(op);
			}
			for (let ck = 0; ck < 60; ck++) if (op.cNext[ck] !== ck) {
				opsByC[ck].push(op);
				if (!op.isPureC3) pairOpsByC[ck].push(op);
			}
		}
		const uRing = [
			"F",
			"R",
			"BR",
			"BL",
			"L"
		];
		const rotFace = (f, r) => f === "U" ? "U" : uRing[((uRing.indexOf(f) - r) % 5 + 5) % 5];
		const rotSeq = (seq, r) => seq.map((m) => {
			const face = m.replace(/['2]/g, "");
			return `${rotFace(face, r)}${m.slice(face.length)}`;
		});
		const getUMacro = (seq) => {
			const simp = simplifyMegaminxMoves(seq);
			if (simp.length === 0) return null;
			const eff = applySeqEff(simp);
			for (let i = 0; i < 25; i++) if (eff.ep[i] !== i || eff.eo[i] !== 0) return null;
			for (let i = 0; i < 15; i++) if (eff.cp[i] !== i || eff.co[i] !== 0) return null;
			const ep = [];
			const eo = [];
			const cp = [];
			const co = [];
			for (let i = 0; i < 5; i++) {
				ep.push(eff.ep[25 + i] - 25);
				eo.push(eff.eo[25 + i]);
			}
			for (let i = 0; i < 5; i++) {
				cp.push(eff.cp[15 + i] - 15);
				co.push(eff.co[15 + i]);
			}
			return {
				seq: simp,
				ep,
				eo,
				cp,
				co
			};
		};
		const ollTriggersRaw = [
			[
				"R",
				"U",
				"R'",
				"U",
				"R",
				"U2'",
				"R'"
			],
			[
				"R",
				"U2",
				"R'",
				"U'",
				"R",
				"U'",
				"R'"
			],
			[
				"F",
				"R",
				"U",
				"R'",
				"U'",
				"F'"
			],
			[
				"F",
				"U",
				"R",
				"U'",
				"R'",
				"F'"
			],
			[
				"R",
				"U",
				"R'",
				"U'",
				"R'",
				"F",
				"R",
				"F'"
			],
			[
				"F",
				"R'",
				"F'",
				"R",
				"U",
				"R",
				"U'",
				"R'"
			],
			[
				"R'",
				"U'",
				"R",
				"U'",
				"R'",
				"U2",
				"R"
			],
			[
				"R'",
				"U2'",
				"R",
				"U",
				"R'",
				"U",
				"R"
			],
			[
				"R",
				"U",
				"R'",
				"U",
				"R",
				"U'",
				"R'",
				"U",
				"R",
				"U2'",
				"R'"
			],
			[
				"F",
				"R",
				"U",
				"R'",
				"U'",
				"R",
				"U",
				"R'",
				"U'",
				"F'"
			],
			[
				"F'",
				"U'",
				"F",
				"U'",
				"F'",
				"U2",
				"F"
			],
			[
				"R",
				"U2",
				"R'",
				"U'",
				"R",
				"U",
				"R'",
				"U'",
				"R",
				"U'",
				"R'"
			]
		];
		const ollMacros = [];
		const ollSeen = /* @__PURE__ */ new Set();
		const addOll = (seq) => {
			const m = getUMacro(seq);
			if (!m) return;
			const k = m.ep.join("") + m.eo.join("") + m.cp.join("") + m.co.join("");
			if (!ollSeen.has(k)) {
				ollSeen.add(k);
				ollMacros.push(m);
			}
		};
		for (const s of sufs) addOll([`U${s}`]);
		for (const raw of ollTriggersRaw) for (let r = 0; r < 5; r++) {
			const seq = rotSeq(raw, r);
			addOll(seq);
			addOll(seq.slice().reverse().map(invertMegaminxMove));
		}
		const ollTable = /* @__PURE__ */ new Map();
		{
			const bestLen = /* @__PURE__ */ new Map();
			const buckets = Array.from({ length: 30 }, () => []);
			const k0 = "0000000000";
			ollTable.set(k0, []);
			bestLen.set(k0, 0);
			buckets[0].push({
				k: k0,
				eo: [
					0,
					0,
					0,
					0,
					0
				],
				co: [
					0,
					0,
					0,
					0,
					0
				],
				d: 0
			});
			for (let d = 0; d < 28 && ollTable.size < 1296; d++) for (const cur of buckets[d]) {
				if (bestLen.get(cur.k) < d) continue;
				const curSol = ollTable.get(cur.k);
				for (const mac of ollMacros) {
					const nd = d + mac.seq.length;
					if (nd >= buckets.length) continue;
					const neo = [
						0,
						0,
						0,
						0,
						0
					];
					const nco = [
						0,
						0,
						0,
						0,
						0
					];
					let k = "";
					for (let i = 0; i < 5; i++) {
						neo[i] = cur.eo[mac.ep[i]] ^ mac.eo[i];
						k += neo[i];
					}
					for (let i = 0; i < 5; i++) {
						nco[i] = (cur.co[mac.cp[i]] + mac.co[i]) % 3;
						k += nco[i];
					}
					const prev = bestLen.get(k);
					if (prev === void 0 || nd < prev) {
						const sol = simplifyMegaminxMoves([...mac.seq.slice().reverse().map(invertMegaminxMove), ...curSol]);
						bestLen.set(k, nd);
						ollTable.set(k, sol);
						buckets[nd].push({
							k,
							eo: neo,
							co: nco,
							d: nd
						});
					}
				}
			}
		}
		const pllMacros = [];
		const pllSeen = /* @__PURE__ */ new Set();
		const addPll = (seq) => {
			const m = getUMacro(seq);
			if (!m || m.eo.some((x) => x !== 0) || m.co.some((x) => x !== 0)) return;
			const k = m.ep.join("") + m.cp.join("");
			if (k === "0123401234" || pllSeen.has(k)) return;
			pllSeen.add(k);
			pllMacros.push(m);
		};
		for (const s of sufs) addPll([`U${s}`]);
		for (const alg of [
			[
				"R",
				"U",
				"R'",
				"F'",
				"R",
				"U",
				"R'",
				"U'",
				"R'",
				"F",
				"R2",
				"U'",
				"R'"
			],
			[
				"R",
				"U",
				"R'",
				"U'",
				"R'",
				"F",
				"R2",
				"U'",
				"R'",
				"U'",
				"R",
				"U",
				"R'",
				"F'"
			],
			[
				"R",
				"U",
				"R'",
				"U",
				"R'",
				"U'",
				"R2",
				"U'",
				"R'",
				"U",
				"R'",
				"U",
				"R"
			],
			[
				"F",
				"R",
				"U'",
				"R'",
				"U'",
				"R",
				"U",
				"R'",
				"F'",
				"R",
				"U",
				"R'",
				"U'",
				"R'",
				"F",
				"R",
				"F'"
			],
			[
				"L'",
				"U'",
				"L",
				"F",
				"L'",
				"U'",
				"L",
				"U",
				"L",
				"F'",
				"L2",
				"U",
				"L"
			],
			[
				"F",
				"R",
				"U'",
				"R'",
				"U'",
				"R",
				"U",
				"R'",
				"F'",
				"R",
				"U",
				"R'",
				"U'",
				"R'",
				"F",
				"R",
				"F'"
			],
			[
				"R",
				"U",
				"R'",
				"U",
				"R",
				"U2'",
				"R'",
				"U",
				"R",
				"U2",
				"R'",
				"U'",
				"R",
				"U'",
				"R'"
			],
			[
				"R",
				"U2",
				"R'",
				"U'",
				"R",
				"U'",
				"R'",
				"U",
				"R",
				"U",
				"R'",
				"U",
				"R",
				"U2'",
				"R'"
			],
			[
				"R",
				"U",
				"R'",
				"U",
				"R'",
				"U",
				"R",
				"U",
				"R'",
				"U'",
				"R",
				"U'",
				"R2'",
				"U2'",
				"R"
			],
			[
				"R'",
				"U",
				"R",
				"U",
				"R",
				"U'",
				"R'",
				"U'",
				"R'",
				"U2",
				"R",
				"U",
				"R'",
				"U2",
				"R"
			],
			[
				"R",
				"U2",
				"R'",
				"U",
				"R",
				"U2",
				"R'",
				"U",
				"F",
				"U",
				"F'",
				"U'",
				"F",
				"U'",
				"F'"
			]
		]) for (let r = 0; r < 5; r++) {
			const seq = rotSeq(alg, r);
			addPll(seq);
			addPll(seq.slice().reverse().map(invertMegaminxMove));
		}
		const pureOll = ollMacros.filter((m) => m.seq.length > 1);
		const uOpts = [
			[],
			["U"],
			["U'"],
			["U2"],
			["U2'"]
		];
		for (const o1 of pureOll) for (const um of uOpts) for (const o2 of pureOll) if (o1.seq.length + um.length + o2.seq.length <= 16) addPll([
			...o1.seq,
			...um,
			...o2.seq
		]);
		const uCornerComm = [];
		for (const fA of uRing) for (const fC of MEGAMINX_FACE_ORDER) {
			if (!isAdj(fA, fC) || fC === "U" || isAdj("U", fC)) continue;
			for (const sA of ["", "'"]) {
				const mA = `${fA}${sA}`;
				const mAi = invertMegaminxMove(mA);
				for (const sC of sufs) {
					const mC = `${fC}${sC}`;
					const mCi = invertMegaminxMove(mC);
					for (const sU of sufs) {
						const mU = `U${sU}`;
						const seq = [
							mA,
							mC,
							mAi,
							mU,
							mA,
							mCi,
							mAi,
							invertMegaminxMove(mU)
						];
						const eff = applySeqEff(seq);
						let edgeBroken = false;
						for (let i = 0; i < 30; i++) if (eff.ep[i] !== i || eff.eo[i] !== 0) {
							edgeBroken = true;
							break;
						}
						if (edgeBroken) continue;
						const lowChanged = [];
						for (let i = 0; i < 15; i++) if (eff.cp[i] !== i || eff.co[i] !== 0) lowChanged.push(i);
						if (lowChanged.length === 1) uCornerComm.push({
							lowC: lowChanged[0],
							seq
						});
					}
				}
			}
		}
		for (const c1 of uCornerComm) for (const c2 of uCornerComm) {
			if (c1.lowC !== c2.lowC) continue;
			for (const sU of [
				"",
				"'",
				"2",
				"2'"
			]) {
				const u = `U${sU}`;
				const ui = invertMegaminxMove(u);
				addPll([
					...c1.seq,
					u,
					...c2.seq,
					ui
				]);
			}
			addPll([...c1.seq, ...c2.seq]);
		}
		const pllTable = /* @__PURE__ */ new Map();
		{
			const bestLen = /* @__PURE__ */ new Map();
			const buckets = Array.from({ length: 65 }, () => []);
			const k0 = "0123401234";
			pllTable.set(k0, []);
			bestLen.set(k0, 0);
			buckets[0].push({
				k: k0,
				ep: [
					0,
					1,
					2,
					3,
					4
				],
				cp: [
					0,
					1,
					2,
					3,
					4
				],
				d: 0
			});
			for (let d = 0; d < 64 && pllTable.size < 3600; d++) for (const cur of buckets[d]) {
				if (cur.d > bestLen.get(cur.k)) continue;
				const curSol = pllTable.get(cur.k);
				for (const mac of pllMacros) {
					const nd = d + mac.seq.length;
					if (nd >= buckets.length) continue;
					const nep = [
						0,
						0,
						0,
						0,
						0
					];
					const ncp = [
						0,
						0,
						0,
						0,
						0
					];
					let k = "";
					for (let i = 0; i < 5; i++) {
						nep[i] = cur.ep[mac.ep[i]];
						k += nep[i];
					}
					for (let i = 0; i < 5; i++) {
						ncp[i] = cur.cp[mac.cp[i]];
						k += ncp[i];
					}
					const prev = bestLen.get(k);
					if (prev === void 0 || nd < prev) {
						const sol = simplifyMegaminxMoves([...mac.seq.slice().reverse().map(invertMegaminxMove), ...curSol]);
						bestLen.set(k, nd);
						pllTable.set(k, sol);
						buckets[nd].push({
							k,
							ep: nep,
							cp: ncp,
							d: nd
						});
					}
				}
			}
		}
		cachedSolverTables = {
			mvIdx,
			mvFace,
			mvInv,
			mvEff,
			mvENext,
			microOps,
			shortOps3,
			shortOps8,
			opsByE,
			opsByC,
			pairOpsByE,
			pairOpsByC,
			ollTable,
			pllTable
		};
		return cachedSolverTables;
	}
	const scrEp1 = /* @__PURE__ */ new Int8Array(30);
	const scrEo1 = /* @__PURE__ */ new Int8Array(30);
	const scrCp1 = /* @__PURE__ */ new Int8Array(20);
	const scrCo1 = /* @__PURE__ */ new Int8Array(20);
	const scrEp2 = /* @__PURE__ */ new Int8Array(30);
	const scrEo2 = /* @__PURE__ */ new Int8Array(30);
	const scrCp2 = /* @__PURE__ */ new Int8Array(20);
	const scrCo2 = /* @__PURE__ */ new Int8Array(20);
	const dist1 = /* @__PURE__ */ new Int16Array(60);
	const prevKey1 = /* @__PURE__ */ new Int8Array(60);
	const prevOp1 = new Array(60).fill(null);
	const buckets1 = Array.from({ length: 32 }, () => []);
	const distPair = /* @__PURE__ */ new Int16Array(3600);
	const prevSPair = /* @__PURE__ */ new Int16Array(3600);
	const prevOpPair = new Array(3600).fill(null);
	const bucketsPair = Array.from({ length: 24 }, () => []);
	function getSafeOpSet(lockedE, lockedC, safeCache) {
		const key = `${lockedE}|${lockedC}`;
		let cached = safeCache.get(key);
		if (!cached) {
			cached = {
				byE: new Array(60).fill(null),
				byC: new Array(60).fill(null),
				pairByE: new Array(60).fill(null),
				pairByC: new Array(60).fill(null),
				safeAll: null,
				safePair: null,
				lockedE,
				lockedC
			};
			safeCache.set(key, cached);
		}
		return cached;
	}
	function filterSafeOps(src, lockedE, lockedC) {
		const out = [];
		for (let i = 0; i < src.length; i++) {
			const op = src[i];
			if ((op.maskE & lockedE) === 0 && (op.maskC & lockedC) === 0) out.push(op);
		}
		return out;
	}
	function getSafeSlotList(tables, safeSet, kind, slot) {
		const cacheArr = kind === "E" ? safeSet.byE : kind === "C" ? safeSet.byC : kind === "PE" ? safeSet.pairByE : safeSet.pairByC;
		let list = cacheArr[slot];
		if (!list) {
			list = filterSafeOps(kind === "E" ? tables.opsByE[slot] : kind === "C" ? tables.opsByC[slot] : kind === "PE" ? tables.pairOpsByE[slot] : tables.pairOpsByC[slot], safeSet.lockedE, safeSet.lockedC);
			cacheArr[slot] = list;
		}
		return list;
	}
	function getSafeAllOps(tables, safeSet) {
		if (!safeSet.safeAll) safeSet.safeAll = filterSafeOps(tables.microOps, safeSet.lockedE, safeSet.lockedC);
		return safeSet.safeAll;
	}
	function getSafePairOps(tables, safeSet) {
		if (!safeSet.safePair) {
			const all = getSafeAllOps(tables, safeSet);
			const out = [];
			for (let i = 0; i < all.length; i++) if (!all[i].isPureC3) out.push(all[i]);
			safeSet.safePair = out;
		}
		return safeSet.safePair;
	}
	function indexOpsBySlot(ops, skipPureC3) {
		const byE = Array.from({ length: 60 }, () => []);
		const byC = Array.from({ length: 60 }, () => []);
		for (let i = 0; i < ops.length; i++) {
			const op = ops[i];
			if (skipPureC3 && op.isPureC3) continue;
			for (let ek = 0; ek < 60; ek++) if (op.eNext[ek] !== ek) byE[ek].push(op);
			for (let ck = 0; ck < 60; ck++) if (op.cNext[ck] !== ck) byC[ck].push(op);
		}
		return {
			byE,
			byC
		};
	}
	function buildConjugatedOps(tables, safeOps, lockedE, lockedC, pool, poolTag, conjCache) {
		const cacheKey = `${lockedE}|${lockedC}|${poolTag}`;
		const cached = conjCache.get(cacheKey);
		if (cached) return cached;
		const conjOps = [...safeOps];
		const seenConj = /* @__PURE__ */ new Set();
		for (let i = 0; i < safeOps.length; i++) seenConj.add(opSignature(safeOps[i].eff));
		for (let si = 0; si < 48; si++) {
			const sMove = ALL_MEGAMINX_MOVES[si];
			const invMove = ALL_MEGAMINX_MOVES[tables.mvInv[si]];
			const mEff = tables.mvEff[si];
			const iEff = tables.mvEff[tables.mvInv[si]];
			for (let pi = 0; pi < pool.length; pi++) {
				const op = pool[pi];
				const oe = op.eff;
				for (let i = 0; i < 30; i++) {
					const src = oe.ep[i];
					scrEp1[i] = mEff.ep[src];
					scrEo1[i] = mEff.eo[src] ^ oe.eo[i];
				}
				for (let i = 0; i < 20; i++) {
					const src = oe.cp[i];
					scrCp1[i] = mEff.cp[src];
					scrCo1[i] = (mEff.co[src] + oe.co[i]) % 3;
				}
				let maskE = 0;
				let maskC = 0;
				let bad = false;
				for (let i = 0; i < 30; i++) {
					const src = iEff.ep[i];
					const e = scrEp1[src];
					const o = scrEo1[src] ^ iEff.eo[i];
					if (e !== i || o !== 0) {
						if (lockedE >> i & 1) {
							bad = true;
							break;
						}
						maskE |= 1 << i;
					}
					scrEp2[i] = e;
					scrEo2[i] = o;
				}
				if (bad) continue;
				for (let i = 0; i < 20; i++) {
					const src = iEff.cp[i];
					const c = scrCp1[src];
					const o = (scrCo1[src] + iEff.co[i]) % 3;
					if (c !== i || o !== 0) {
						if (lockedC >> i & 1) {
							bad = true;
							break;
						}
						maskC |= 1 << i;
					}
					scrCp2[i] = c;
					scrCo2[i] = o;
				}
				if (bad || maskE === 0 && maskC === 0) continue;
				const sig = opSignatureRaw(scrEp2, scrEo2, scrCp2, scrCo2);
				if (seenConj.has(sig)) continue;
				seenConj.add(sig);
				const cEff = {
					ep: new Int8Array(scrEp2),
					eo: new Int8Array(scrEo2),
					cp: new Int8Array(scrCp2),
					co: new Int8Array(scrCo2)
				};
				const seq = simplifyMegaminxMoves([
					sMove,
					...op.seq,
					invMove
				]);
				const { eNext, cNext } = buildTransitionTables(cEff);
				conjOps.push({
					seq,
					eff: cEff,
					maskE,
					maskC,
					len: seq.length,
					eNext,
					cNext,
					isPureC3: false
				});
			}
		}
		conjOps.sort((a, b) => a.len - b.len);
		const pack = {
			all: indexOpsBySlot(conjOps, false),
			pair: indexOpsBySlot(conjOps, true)
		};
		conjCache.set(cacheKey, pack);
		return pack;
	}
	function runPieceDijkstra(tables, safeSet, fixedBySlot, isEdge, k0, goal, maxD) {
		dist1.fill(9999);
		for (let d = 0; d <= maxD; d++) buckets1[d].length = 0;
		dist1[k0] = 0;
		buckets1[0].push(k0);
		const kind = isEdge ? "E" : "C";
		for (let d = 0; d <= maxD; d++) {
			const b = buckets1[d];
			for (let bi = 0; bi < b.length; bi++) {
				const ck = b[bi];
				if (d > dist1[ck]) continue;
				if (ck === goal) {
					const seq = [];
					let cur = goal;
					while (cur !== k0) {
						const op = prevOp1[cur];
						seq.unshift(...op.seq);
						cur = prevKey1[cur];
					}
					return simplifyMegaminxMoves(seq);
				}
				const ops = fixedBySlot ? fixedBySlot[ck] : getSafeSlotList(tables, safeSet, kind, ck);
				for (let oi = 0; oi < ops.length; oi++) {
					const op = ops[oi];
					const nd = d + op.len;
					if (nd > maxD) break;
					const nk = isEdge ? op.eNext[ck] : op.cNext[ck];
					if (nd < dist1[nk]) {
						dist1[nk] = nd;
						prevKey1[nk] = ck;
						prevOp1[nk] = op;
						buckets1[nd].push(nk);
					}
				}
			}
		}
		return null;
	}
	function solvePieceFast(tables, start, type, targetId, lockedE, lockedC, safeCache, conjCache) {
		const isEdge = type === "E";
		let k0 = 0;
		if (isEdge) {
			for (let i = 0; i < 30; i++) if (start.ep[i] === targetId) {
				k0 = i << 1 | start.eo[i];
				break;
			}
		} else for (let i = 0; i < 20; i++) if (start.cp[i] === targetId) {
			k0 = i * 3 + start.co[i];
			break;
		}
		const goal = isEdge ? targetId << 1 : targetId * 3;
		if (k0 === goal) return [];
		const safeSet = getSafeOpSet(lockedE, lockedC, safeCache);
		let res = runPieceDijkstra(tables, safeSet, null, isEdge, k0, goal, 16);
		if (res) return res;
		const safeAll = getSafeAllOps(tables, safeSet);
		const conj3 = buildConjugatedOps(tables, safeAll, lockedE, lockedC, tables.shortOps3, "3", conjCache);
		res = runPieceDijkstra(tables, null, isEdge ? conj3.all.byE : conj3.all.byC, isEdge, k0, goal, 22);
		if (res) return res;
		const conj8 = buildConjugatedOps(tables, safeAll, lockedE, lockedC, tables.shortOps8, "8", conjCache);
		res = runPieceDijkstra(tables, null, isEdge ? conj8.all.byE : conj8.all.byC, isEdge, k0, goal, 26);
		if (res) return res;
		throw new Error(`Unable to find path for piece ${type}#${targetId}.`);
	}
	function runPairDijkstra(tables, safeSet, fixedByC, fixedByE, s0, sGoal, limit) {
		distPair.fill(9999);
		for (let d = 0; d <= limit; d++) bucketsPair[d].length = 0;
		distPair[s0] = 0;
		bucketsPair[0].push(s0);
		for (let d = 0; d <= limit; d++) {
			const b = bucketsPair[d];
			for (let bi = 0; bi < b.length; bi++) {
				const cs = b[bi];
				if (d > distPair[cs]) continue;
				if (cs === sGoal) {
					const seq = [];
					let cur = sGoal;
					while (cur !== s0) {
						const op = prevOpPair[cur];
						seq.unshift(...op.seq);
						cur = prevSPair[cur];
					}
					return simplifyMegaminxMoves(seq);
				}
				const ck = cs / 60 | 0;
				const ek = cs - ck * 60;
				const opsC = fixedByC ? fixedByC[ck] : getSafeSlotList(tables, safeSet, "PC", ck);
				for (let oi = 0; oi < opsC.length; oi++) {
					const op = opsC[oi];
					const nd = d + op.len;
					if (nd > limit) break;
					const ns = op.cNext[ck] * 60 + op.eNext[ek];
					if (nd < distPair[ns]) {
						distPair[ns] = nd;
						prevSPair[ns] = cs;
						prevOpPair[ns] = op;
						bucketsPair[nd].push(ns);
					}
				}
				const ckBase = ck * 60;
				const opsE = fixedByE ? fixedByE[ek] : getSafeSlotList(tables, safeSet, "PE", ek);
				for (let oi = 0; oi < opsE.length; oi++) {
					const op = opsE[oi];
					const nd = d + op.len;
					if (nd > limit) break;
					if (op.cNext[ck] !== ck) continue;
					const ns = ckBase + op.eNext[ek];
					if (nd < distPair[ns]) {
						distPair[ns] = nd;
						prevSPair[ns] = cs;
						prevOpPair[ns] = op;
						bucketsPair[nd].push(ns);
					}
				}
			}
		}
		return null;
	}
	function solvePairFast(tables, start, cId, eId, lockedE, lockedC, maxDist, safeCache, conjCache) {
		if (maxDist < 0) return null;
		let ck0 = 0;
		let ek0 = 0;
		for (let i = 0; i < 20; i++) if (start.cp[i] === cId) {
			ck0 = i * 3 + start.co[i];
			break;
		}
		for (let i = 0; i < 30; i++) if (start.ep[i] === eId) {
			ek0 = i << 1 | start.eo[i];
			break;
		}
		const s0 = ck0 * 60 + ek0;
		const sGoal = cId * 3 * 60 + (eId << 1);
		if (s0 === sGoal) return [];
		const safeSet = getSafeOpSet(lockedE, lockedC, safeCache);
		const direct = runPairDijkstra(tables, safeSet, null, null, s0, sGoal, maxDist);
		if (direct) return direct;
		if (maxDist >= 8) {
			const safePair = getSafePairOps(tables, safeSet);
			if (safePair.length < 45) {
				const conj3 = buildConjugatedOps(tables, safePair, lockedE, lockedC, tables.shortOps3, "3", conjCache);
				return runPairDijkstra(tables, null, conj3.pair.byC, conj3.pair.byE, s0, sGoal, maxDist);
			}
		}
		return null;
	}
	function solveDStarBeam(tables, start) {
		let p0 = 0, p1 = 0, p2 = 0, p3 = 0, p4 = 0;
		for (let i = 0; i < 30; i++) {
			const e = start.ep[i];
			if (e < 5) {
				const k = i << 1 | start.eo[i];
				if (e === 0) p0 = k;
				else if (e === 1) p1 = k;
				else if (e === 2) p2 = k;
				else if (e === 3) p3 = k;
				else p4 = k;
			}
		}
		const goalKey = 0x8184080;
		const startKey = p0 | p1 << 6 | p2 << 12 | p3 << 18 | p4 << 24;
		if (startKey === goalKey) return [];
		const mvENext = tables.mvENext;
		const mvFace = tables.mvFace;
		let beam = [{
			key: startKey,
			parent: null,
			move: -1,
			lastFace: -1,
			score: 0
		}];
		for (let step = 1; step <= 11; step++) {
			const nexts = [];
			const seen = /* @__PURE__ */ new Set();
			for (let bi = 0; bi < beam.length; bi++) {
				const node = beam[bi];
				const nk0 = node.key & 63;
				const nk1 = node.key >>> 6 & 63;
				const nk2 = node.key >>> 12 & 63;
				const nk3 = node.key >>> 18 & 63;
				const nk4 = node.key >>> 24 & 63;
				const lastF = node.lastFace;
				for (let mi = 0; mi < 48; mi++) {
					const f = mvFace[mi];
					if (f === lastF) continue;
					const en = mvENext[mi];
					const np0 = en[nk0];
					const np1 = en[nk1];
					const np2 = en[nk2];
					const np3 = en[nk3];
					const np4 = en[nk4];
					const key = np0 | np1 << 6 | np2 << 12 | np3 << 18 | np4 << 24;
					if (key === goalKey) {
						const idxs = [mi];
						let cur = node;
						while (cur && cur.move >= 0) {
							idxs.push(cur.move);
							cur = cur.parent;
						}
						idxs.reverse();
						return idxs.map((idx) => ALL_MEGAMINX_MOVES[idx]);
					}
					if (seen.has(key)) continue;
					seen.add(key);
					let done = 0;
					if (np0 === 0) done++;
					if (np1 === 2) done++;
					if (np2 === 4) done++;
					if (np3 === 6) done++;
					if (np4 === 8) done++;
					let near = 0;
					if (np0 < 20) near++;
					if (np1 < 20) near++;
					if (np2 < 20) near++;
					if (np3 < 20) near++;
					if (np4 < 20) near++;
					nexts.push({
						key,
						parent: node,
						move: mi,
						lastFace: f,
						score: done * 14 + near
					});
				}
			}
			nexts.sort((a, b) => b.score - a.score);
			beam = nexts.length > 300 ? nexts.slice(0, 300) : nexts;
		}
		return [];
	}
	function solveMegaminxPhasedFromStickers(stickers) {
		if (isSolvedMegaminx(stickers)) return {
			moves: [],
			phases: []
		};
		const val = validateMegaminxState(stickers);
		if (!val.valid || !val.pieceState) throw new Error(val.error ?? "Invalid Megaminx state.");
		const tables = getSolverTables();
		const ps = clonePieceState(val.pieceState);
		const safeCache = /* @__PURE__ */ new Map();
		const conjCache = /* @__PURE__ */ new Map();
		const rawPhases = [];
		const runStage = (name, fn) => {
			const stageMoves = [];
			const push = (seq) => {
				if (seq.length === 0) return;
				applySeqInPlace(ps, seq);
				stageMoves.push(...seq);
			};
			fn(push);
			rawPhases.push({
				name,
				moves: stageMoves
			});
		};
		let lockedE = 0;
		let lockedC = 0;
		runStage("Bottom Star", (push) => {
			push(solveDStarBeam(tables, ps));
			for (let i = 0; i < 5; i++) {
				if (!(ps.ep[i] === i && ps.eo[i] === 0)) push(solvePieceFast(tables, ps, "E", i, lockedE, lockedC, safeCache, conjCache));
				lockedE |= 1 << i;
			}
		});
		const bestPairSeq = (c, e, cap) => {
			const joint = solvePairFast(tables, ps, c, e, lockedE, lockedC, Math.min(13, cap), safeCache, conjCache);
			if (joint) return joint;
			const s1a = solvePieceFast(tables, ps, "C", c, lockedE, lockedC, safeCache, conjCache);
			const t1 = clonePieceState(ps);
			applySeqInPlace(t1, s1a);
			const s1b = solvePieceFast(tables, t1, "E", e, lockedE, lockedC | 1 << c, safeCache, conjCache);
			let best = simplifyMegaminxMoves([...s1a, ...s1b]);
			const s2a = solvePieceFast(tables, ps, "E", e, lockedE, lockedC, safeCache, conjCache);
			if (s2a.length < best.length) {
				const t2 = clonePieceState(ps);
				applySeqInPlace(t2, s2a);
				const s2b = solvePieceFast(tables, t2, "C", c, lockedE | 1 << e, lockedC, safeCache, conjCache);
				const seq2 = simplifyMegaminxMoves([...s2a, ...s2b]);
				if (seq2.length < best.length) best = seq2;
			}
			return best;
		};
		runStage("Lower F2L", (push) => {
			const lowerPairs = [
				[0, 6],
				[1, 5],
				[2, 8],
				[4, 9],
				[3, 7]
			];
			const doneL = /* @__PURE__ */ new Set();
			for (let step = 0; step < 5; step++) {
				let bestSeq = null;
				let bestIdx = -1;
				for (let idx = 0; idx < 5; idx++) {
					if (doneL.has(idx)) continue;
					const cap = bestSeq ? bestSeq.length - 1 : 99;
					const seq = bestPairSeq(lowerPairs[idx][0], lowerPairs[idx][1], cap);
					if (!bestSeq || seq.length < bestSeq.length) {
						bestSeq = seq;
						bestIdx = idx;
						if (bestSeq.length <= 3) break;
					}
				}
				const [bc, be] = lowerPairs[bestIdx];
				push(bestSeq);
				lockedC |= 1 << bc;
				lockedE |= 1 << be;
				doneL.add(bestIdx);
			}
		});
		runStage("Middle Belt", (push) => {
			const midGroups = [
				[
					6,
					13,
					17
				],
				[
					9,
					16,
					14
				],
				[
					5,
					10,
					15
				],
				[
					7,
					19,
					11
				],
				[
					8,
					18,
					12
				]
			];
			const doneM = /* @__PURE__ */ new Set();
			for (let step = 0; step < 5; step++) {
				const best = {
					seq: null,
					idx: -1
				};
				for (let idx = 0; idx < 5; idx++) {
					if (doneM.has(idx)) continue;
					const [c, e1, e2] = midGroups[idx];
					const evalPairFirst = (firstE, secondE) => {
						const cap = best.seq ? best.seq.length - 1 : 99;
						const p = bestPairSeq(c, firstE, cap);
						if (p.length <= cap) {
							const tmp = clonePieceState(ps);
							applySeqInPlace(tmp, p);
							const r = solvePieceFast(tables, tmp, "E", secondE, lockedE | 1 << firstE, lockedC | 1 << c, safeCache, conjCache);
							const seq = simplifyMegaminxMoves([...p, ...r]);
							if (!best.seq || seq.length < best.seq.length) {
								best.seq = seq;
								best.idx = idx;
							}
						}
					};
					const evalEdgeFirst = (firstE, secondE) => {
						const cap = best.seq ? best.seq.length - 1 : 99;
						const sE = solvePieceFast(tables, ps, "E", firstE, lockedE, lockedC, safeCache, conjCache);
						if (sE.length <= cap) {
							const tmp = clonePieceState(ps);
							applySeqInPlace(tmp, sE);
							const remCap = cap - sE.length;
							const pair = solvePairFast(tables, tmp, c, secondE, lockedE | 1 << firstE, lockedC, Math.min(13, remCap), safeCache, conjCache);
							if (pair) {
								const seq = simplifyMegaminxMoves([...sE, ...pair]);
								if (!best.seq || seq.length < best.seq.length) {
									best.seq = seq;
									best.idx = idx;
								}
							}
						}
					};
					evalPairFirst(e1, e2);
					evalPairFirst(e2, e1);
					evalEdgeFirst(e1, e2);
					evalEdgeFirst(e2, e1);
					if (best.seq && best.seq.length <= 4) break;
				}
				const [bc, be1, be2] = midGroups[best.idx];
				push(best.seq);
				lockedC |= 1 << bc;
				lockedE |= 1 << be1 | 1 << be2;
				doneM.add(best.idx);
			}
		});
		runStage("Upper S2L", (push) => {
			const upperPairs = [
				[11, 20],
				[12, 22],
				[13, 24],
				[10, 23],
				[14, 21]
			];
			const doneU = /* @__PURE__ */ new Set();
			for (let step = 0; step < 5; step++) {
				let bestSeq = null;
				let bestIdx = -1;
				for (let idx = 0; idx < 5; idx++) {
					if (doneU.has(idx)) continue;
					const cap = bestSeq ? bestSeq.length - 1 : 99;
					const seq = bestPairSeq(upperPairs[idx][0], upperPairs[idx][1], cap);
					if (!bestSeq || seq.length < bestSeq.length) {
						bestSeq = seq;
						bestIdx = idx;
						if (bestSeq.length <= 3) break;
					}
				}
				const [bc, be] = upperPairs[bestIdx];
				push(bestSeq);
				lockedC |= 1 << bc;
				lockedE |= 1 << be;
				doneU.add(bestIdx);
			}
		});
		runStage("Last Layer · OLL", (push) => {
			let ollKey = "";
			for (let i = 25; i < 30; i++) ollKey += ps.eo[i];
			for (let i = 15; i < 20; i++) ollKey += ps.co[i];
			const ollMoves = tables.ollTable.get(ollKey);
			if (!ollMoves) throw new Error(`OLL state not found (${ollKey}).`);
			push(ollMoves);
		});
		runStage("Last Layer · PLL", (push) => {
			let pllKey = "";
			for (let i = 25; i < 30; i++) pllKey += ps.ep[i] - 25;
			for (let i = 15; i < 20; i++) pllKey += ps.cp[i] - 15;
			const pllMoves = tables.pllTable.get(pllKey);
			if (!pllMoves) throw new Error(`PLL state not found (${pllKey}).`);
			push(pllMoves);
		});
		return buildPhasedSolution(rawPhases, simplifyMegaminxMoves);
	}
	// src/cube/pyraminx.ts
	const PYRAMINX_FACE_ORDER = [
		"F",
		"R",
		"L",
		"D"
	];
	const PYRAMINX_PALETTE = {
		F: {
			id: "F",
			nameVi: "Green",
			hex: "#16A34A",
			textOnColor: "#FFFFFF",
			borderHex: "#15803D"
		},
		R: {
			id: "R",
			nameVi: "Red",
			hex: "#DC2626",
			textOnColor: "#FFFFFF",
			borderHex: "#B91C1C"
		},
		L: {
			id: "L",
			nameVi: "Blue",
			hex: "#2563EB",
			textOnColor: "#FFFFFF",
			borderHex: "#1D4ED8"
		},
		D: {
			id: "D",
			nameVi: "Yellow",
			hex: "#FACC15",
			textOnColor: "#0F172A",
			borderHex: "#CA8A04"
		}
	};
	function createSolvedPyraminx() {
		const arr = [];
		for (const f of PYRAMINX_FACE_ORDER) for (let i = 0; i < 9; i++) arr.push(f);
		return arr;
	}
	function cycle3(arr, a, b, c) {
		const tmp = arr[c];
		arr[c] = arr[b];
		arr[b] = arr[a];
		arr[a] = tmp;
	}
	function applyTipCW(s, vertex) {
		switch (vertex) {
			case "u":
				cycle3(s, 0, 18, 9);
				break;
			case "l":
				cycle3(s, 4, 31, 26);
				break;
			case "r":
				cycle3(s, 8, 13, 35);
				break;
			case "b": cycle3(s, 17, 22, 27);
		}
	}
	function applyLayerCW(s, vertex) {
		switch (vertex) {
			case "U":
				applyTipCW(s, "u");
				cycle3(s, 2, 20, 11);
				cycle3(s, 1, 19, 10);
				cycle3(s, 3, 21, 12);
				break;
			case "L":
				applyTipCW(s, "l");
				cycle3(s, 5, 32, 25);
				cycle3(s, 1, 33, 24);
				cycle3(s, 6, 28, 21);
				break;
			case "R":
				applyTipCW(s, "r");
				cycle3(s, 7, 14, 34);
				cycle3(s, 3, 15, 33);
				cycle3(s, 6, 10, 30);
				break;
			case "B":
				applyTipCW(s, "b");
				cycle3(s, 16, 23, 29);
				cycle3(s, 12, 24, 30);
				cycle3(s, 15, 19, 28);
		}
	}
	function applyMovePyraminx(stickers, move) {
		const s = [...stickers];
		const base = move[0];
		const turns = move.endsWith("'") ? 2 : 1;
		for (let t = 0; t < turns; t++) if (base === "u" || base === "l" || base === "r" || base === "b") applyTipCW(s, base);
		else applyLayerCW(s, base);
		return s;
	}
	function isSolvedPyraminx(stickers) {
		for (let f = 0; f < 4; f++) {
			const base = stickers[f * 9];
			if (base === "X") return false;
			for (let i = 1; i < 9; i++) if (stickers[f * 9 + i] !== base) return false;
		}
		return true;
	}
	const TIP_INDICES = [
		[
			0,
			18,
			9
		],
		[
			4,
			31,
			26
		],
		[
			8,
			13,
			35
		],
		[
			17,
			22,
			27
		]
	];
	const CENTER_INDICES_PYR = [
		[
			2,
			20,
			11
		],
		[
			5,
			32,
			25
		],
		[
			7,
			14,
			34
		],
		[
			16,
			23,
			29
		]
	];
	const VERTEX_TARGET_COLORS = [
		[
			"F",
			"L",
			"R"
		],
		[
			"F",
			"D",
			"L"
		],
		[
			"F",
			"R",
			"D"
		],
		[
			"R",
			"L",
			"D"
		]
	];
	const PYR_EDGE_FACELETS = [
		[1, 21],
		[3, 10],
		[6, 33],
		[19, 12],
		[24, 28],
		[15, 30]
	];
	const PYR_EDGE_COLORS = [
		["F", "L"],
		["F", "R"],
		["F", "D"],
		["L", "R"],
		["L", "D"],
		["R", "D"]
	];
	function findCyclicRotation(actual, target) {
		for (let rot = 0; rot < 3; rot++) if (actual[0] === target[rot] && actual[1] === target[(rot + 1) % 3] && actual[2] === target[(rot + 2) % 3]) return rot;
		return -1;
	}
	function validatePyraminxState(stickers) {
		const blanks = stickers.filter((c) => c === "X").length;
		if (blanks > 0) return {
			valid: false,
			error: `${blanks} sticker(s) are still uncolored. Please fill all 36 stickers on the Pyraminx.`
		};
		const counts = {
			F: 0,
			R: 0,
			L: 0,
			D: 0
		};
		for (const c of stickers) if (c !== "X") counts[c]++;
		for (const face of PYRAMINX_FACE_ORDER) if (counts[face] !== 9) return {
			valid: false,
			error: `${PYRAMINX_PALETTE[face].nameVi} currently has ${counts[face]} stickers (each color must have exactly 9).`
		};
		const allColors = [
			"F",
			"R",
			"L",
			"D"
		];
		const missingAtVertex = [];
		for (let v = 0; v < 4; v++) {
			const idx = CENTER_INDICES_PYR[v];
			const cols = [
				stickers[idx[0]],
				stickers[idx[1]],
				stickers[idx[2]]
			];
			if (new Set(cols).size !== 3) return {
				valid: false,
				error: "The 3 axial centers around each vertex must have 3 distinct colors."
			};
			const missing = allColors.find((c) => !cols.includes(c));
			if (!missing) return {
				valid: false,
				error: "Invalid axial center color layout."
			};
			missingAtVertex.push(missing);
		}
		if (new Set(missingAtVertex).size !== 4) return {
			valid: false,
			error: "The 4 axial center clusters do not match (each vertex cluster must miss a different color)."
		};
		const colorToFace = {
			[missingAtVertex[0]]: "D",
			[missingAtVertex[1]]: "R",
			[missingAtVertex[2]]: "L",
			[missingAtVertex[3]]: "F"
		};
		const norm = stickers.map((c) => colorToFace[c]);
		const centerRot = [];
		const tipRot = [];
		for (let v = 0; v < 4; v++) {
			const cIdx = CENTER_INDICES_PYR[v];
			const cRot = findCyclicRotation([
				norm[cIdx[0]],
				norm[cIdx[1]],
				norm[cIdx[2]]
			], VERTEX_TARGET_COLORS[v]);
			if (cRot === -1) return {
				valid: false,
				error: "The cyclic color order of the axial centers does not match a standard Pyraminx."
			};
			centerRot.push(cRot);
			const tIdx = TIP_INDICES[v];
			const tRot = findCyclicRotation([
				norm[tIdx[0]],
				norm[tIdx[1]],
				norm[tIdx[2]]
			], VERTEX_TARGET_COLORS[v]);
			if (tRot === -1) return {
				valid: false,
				error: "The cyclic color order on a vertex tip does not match its 3 surrounding faces."
			};
			tipRot.push(tRot);
		}
		const ep = new Array(6).fill(-1);
		const eo = new Array(6).fill(0);
		const seenEdges = /* @__PURE__ */ new Set();
		for (let i = 0; i < 6; i++) {
			const [f0, f1] = PYR_EDGE_FACELETS[i];
			const c0 = norm[f0];
			const c1 = norm[f1];
			let match = -1;
			let ori = 0;
			for (let j = 0; j < 6; j++) {
				if (PYR_EDGE_COLORS[j][0] === c0 && PYR_EDGE_COLORS[j][1] === c1) {
					match = j;
					ori = 0;
					break;
				}
				if (PYR_EDGE_COLORS[j][0] === c1 && PYR_EDGE_COLORS[j][1] === c0) {
					match = j;
					ori = 1;
					break;
				}
			}
			if (match === -1) return {
				valid: false,
				error: "An edge piece has two matching or invalid colors."
			};
			if (seenEdges.has(match)) return {
				valid: false,
				error: "Duplicate edge piece detected on the Pyraminx."
			};
			seenEdges.add(match);
			ep[i] = match;
			eo[i] = ori;
		}
		if (eo.reduce((a, b) => a + b, 0) % 2 !== 0) return {
			valid: false,
			error: "Edge flip error: An edge is flipped, making this Pyraminx state unsolvable."
		};
		let swaps = 0;
		const visited = new Array(6).fill(false);
		for (let i = 0; i < 6; i++) if (!visited[i]) {
			let len = 0;
			let j = i;
			while (!visited[j]) {
				visited[j] = true;
				j = ep[j];
				len++;
			}
			if (len > 1) swaps += len - 1;
		}
		if (swaps % 2 !== 0) return {
			valid: false,
			error: "Edge permutation error: Two edge pieces are swapped (unsolvable state)."
		};
		return {
			valid: true,
			tipRot,
			centerRot,
			ep,
			eo
		};
	}
	const PYR_LAYER_MOVES = [
		"U",
		"U'",
		"L",
		"L'",
		"R",
		"R'",
		"B",
		"B'"
	];
	function encodePerm6(p) {
		let idx = 0;
		let factor = 120;
		const used = new Array(6).fill(false);
		for (let i = 0; i < 5; i++) {
			let smaller = 0;
			for (let v = 0; v < p[i]; v++) if (!used[v]) smaller++;
			used[p[i]] = true;
			idx += smaller * factor;
			factor /= 5 - i;
		}
		return idx;
	}
	function encodeCenter4(c) {
		return ((c[0] * 3 + c[1]) * 3 + c[2]) * 3 + c[3];
	}
	function encodeEdgeState(ep, eo) {
		const pIdx = encodePerm6(ep);
		let oIdx = 0;
		for (let i = 0; i < 5; i++) oIdx = oIdx * 2 + eo[i];
		return pIdx * 32 + oIdx;
	}
	let pyrCenterMove = null;
	let pyrCenterDist = null;
	let pyrEdgeMove = null;
	let pyrEdgeDist = null;
	function ensurePyraminxTables() {
		if (pyrCenterDist && pyrEdgeDist && pyrCenterMove && pyrEdgeMove) return;
		pyrCenterMove = /* @__PURE__ */ new Int8Array(648);
		pyrCenterDist = (/* @__PURE__ */ new Uint8Array(81)).fill(255);
		for (let idx = 0; idx < 81; idx++) {
			const c = [
				Math.floor(idx / 27) % 3,
				Math.floor(idx / 9) % 3,
				Math.floor(idx / 3) % 3,
				idx % 3
			];
			for (let m = 0; m < 8; m++) {
				const v = Math.floor(m / 2);
				const delta = m % 2 === 0 ? 2 : 1;
				const nc = [...c];
				nc[v] = (nc[v] + delta) % 3;
				pyrCenterMove[idx * 8 + m] = encodeCenter4(nc);
			}
		}
		pyrCenterDist[0] = 0;
		const cq = [0];
		let head = 0;
		while (head < cq.length) {
			const cur = cq[head++];
			const d = pyrCenterDist[cur] + 1;
			for (let m = 0; m < 8; m++) {
				const nxt = pyrCenterMove[cur * 8 + m];
				if (pyrCenterDist[nxt] === 255) {
					pyrCenterDist[nxt] = d;
					cq.push(nxt);
				}
			}
		}
		const TOTAL_EDGE = 23040;
		pyrEdgeMove = new Int32Array(TOTAL_EDGE * 8);
		pyrEdgeDist = new Uint8Array(TOTAL_EDGE).fill(255);
		const edgeEffects = [];
		for (const mv of PYR_LAYER_MOVES) {
			const moved = applyMovePyraminx(createSolvedPyraminx(), mv);
			const from = new Array(6);
			const flip = new Array(6);
			for (let i = 0; i < 6; i++) {
				const [f0, f1] = PYR_EDGE_FACELETS[i];
				const c0 = moved[f0];
				const c1 = moved[f1];
				for (let j = 0; j < 6; j++) {
					if (PYR_EDGE_COLORS[j][0] === c0 && PYR_EDGE_COLORS[j][1] === c1) {
						from[i] = j;
						flip[i] = 0;
						break;
					}
					if (PYR_EDGE_COLORS[j][0] === c1 && PYR_EDGE_COLORS[j][1] === c0) {
						from[i] = j;
						flip[i] = 1;
						break;
					}
				}
			}
			edgeEffects.push({
				from,
				flip
			});
		}
		function decodePerm6(idx) {
			const avail = [
				0,
				1,
				2,
				3,
				4,
				5
			];
			const res = new Array(6);
			let factor = 120;
			let rem = idx;
			for (let i = 0; i < 5; i++) {
				const q = Math.floor(rem / factor);
				rem %= factor;
				res[i] = avail.splice(q, 1)[0];
				factor /= 5 - i;
			}
			res[5] = avail[0];
			return res;
		}
		for (let pIdx = 0; pIdx < 720; pIdx++) {
			const ep = decodePerm6(pIdx);
			for (let oIdx = 0; oIdx < 32; oIdx++) {
				const eo = new Array(6).fill(0);
				let parity = 0;
				let rem = oIdx;
				for (let i = 4; i >= 0; i--) {
					eo[i] = rem & 1;
					parity ^= eo[i];
					rem >>= 1;
				}
				eo[5] = parity;
				const curState = pIdx * 32 + oIdx;
				for (let m = 0; m < 8; m++) {
					const eff = edgeEffects[m];
					const nep = new Array(6);
					const neo = new Array(6);
					for (let i = 0; i < 6; i++) {
						const src = eff.from[i];
						nep[i] = ep[src];
						neo[i] = eo[src] ^ eff.flip[i];
					}
					pyrEdgeMove[curState * 8 + m] = encodeEdgeState(nep, neo);
				}
			}
		}
		pyrEdgeDist[0] = 0;
		const eq = [0];
		head = 0;
		while (head < eq.length) {
			const cur = eq[head++];
			const d = pyrEdgeDist[cur] + 1;
			const base = cur * 8;
			for (let m = 0; m < 8; m++) {
				const nxt = pyrEdgeMove[base + m];
				if (pyrEdgeDist[nxt] === 255) {
					pyrEdgeDist[nxt] = d;
					eq.push(nxt);
				}
			}
		}
	}
	function solvePyraminxFromStickers(stickers) {
		const val = validatePyraminxState(stickers);
		if (!val.valid || !val.centerRot || !val.tipRot || !val.ep || !val.eo) throw new Error(val.error ?? "Invalid Pyraminx state.");
		if (isSolvedPyraminx(stickers)) return [];
		ensurePyraminxTables();
		const startCenter = encodeCenter4(val.centerRot);
		const startEdge = encodeEdgeState(val.ep, val.eo);
		const layerPath = [];
		function dfs(cState, eState, g, bound, lastVertex) {
			if (g + Math.max(pyrCenterDist[cState], pyrEdgeDist[eState]) > bound) return false;
			if (cState === 0 && eState === 0) return true;
			for (let m = 0; m < 8; m++) {
				const v = Math.floor(m / 2);
				if (v === lastVertex) continue;
				layerPath.push(m);
				if (dfs(pyrCenterMove[cState * 8 + m], pyrEdgeMove[eState * 8 + m], g + 1, bound, v)) return true;
				layerPath.pop();
			}
			return false;
		}
		let bound = Math.max(pyrCenterDist[startCenter], pyrEdgeDist[startEdge]);
		let foundLayers = [];
		while (bound <= 11) {
			if (dfs(startCenter, startEdge, 0, bound, -1)) {
				foundLayers = layerPath.map((m) => PYR_LAYER_MOVES[m]);
				break;
			}
			bound++;
		}
		let cur = [...stickers];
		for (const m of foundLayers) cur = applyMovePyraminx(cur, m);
		const postVal = validatePyraminxState(cur);
		const tipMoves = [];
		const tipNames = [
			"u",
			"l",
			"r",
			"b"
		];
		if (postVal.valid && postVal.tipRot) {
			for (let v = 0; v < 4; v++) if (postVal.tipRot[v] !== 0) {
				const cand1 = tipNames[v];
				const v1 = validatePyraminxState(applyMovePyraminx(cur, cand1));
				if (v1.tipRot && v1.tipRot[v] === 0) tipMoves.push(cand1);
				else tipMoves.push(`${tipNames[v]}'`);
			}
		}
		return [...foundLayers, ...tipMoves];
	}
	function solvePyraminxPhasedFromStickers(stickers) {
		const moves = solvePyraminxFromStickers(stickers);
		if (moves.length === 0) return {
			moves: [],
			phases: []
		};
		const bodyMoves = moves.filter((m) => m[0] === m[0].toUpperCase());
		const tipMoves = moves.filter((m) => m[0] === m[0].toLowerCase());
		return buildPhasedSolution([{
			name: "Body & Edges",
			moves: bodyMoves
		}, {
			name: "Vertex Tips",
			moves: tipMoves
		}], (s) => s);
	}
	// src/cube/solver.worker.ts
	let initialized3x3 = false;
	function ensure3x3Initialized() {
		if (!initialized3x3) {
			import_cubejs.default.initSolver();
			initialized3x3 = true;
		}
	}
	self.onmessage = (event) => {
		const { id, type, puzzle = "3x3", stickers, centerOri } = event.data;
		try {
			if (type === "init") {
				ensure3x3Initialized();
				self.postMessage({
					id,
					ok: true,
					ready: true
				});
				return;
			}
			if (type === "solve" && stickers) {
				if (puzzle === "2x2") {
					const res = solve2x2PhasedFromStickers(stickers);
					self.postMessage({
						id,
						ok: true,
						moves: res.moves,
						phases: res.phases
					});
					return;
				}
				if (puzzle === "pyraminx") {
					const res = solvePyraminxPhasedFromStickers(stickers);
					self.postMessage({
						id,
						ok: true,
						moves: res.moves,
						phases: res.phases
					});
					return;
				}
				if (puzzle === "5x5") {
					ensure3x3Initialized();
					const res = solve5x5PhasedFromStickers(stickers);
					self.postMessage({
						id,
						ok: true,
						moves: res.moves,
						phases: res.phases
					});
					return;
				}
				if (puzzle === "4x4" || puzzle === "6x6" || puzzle === "7x7") {
					ensure3x3Initialized();
					const res = solveNxNPhasedFromStickers(puzzle === "4x4" ? 4 : puzzle === "6x6" ? 6 : 7, stickers);
					self.postMessage({
						id,
						ok: true,
						moves: res.moves,
						phases: res.phases
					});
					return;
				}
				if (puzzle === "ghost") {
					ensure3x3Initialized();
					const res = solveGhostCubePhasedFromStickers(stickers, centerOri ?? [
						0,
						0,
						0,
						0,
						0,
						0
					]);
					self.postMessage({
						id,
						ok: true,
						moves: res.moves,
						phases: res.phases
					});
					return;
				}
				if (puzzle === "megaminx") {
					const res = solveMegaminxPhasedFromStickers(stickers);
					self.postMessage({
						id,
						ok: true,
						moves: res.moves,
						phases: res.phases
					});
					return;
				}
				if (puzzle === "helicopter") {
					const res = solveHelicopterPhasedFromStickers(stickers);
					self.postMessage({
						id,
						ok: true,
						moves: res.moves,
						phases: res.phases
					});
					return;
				}
				ensure3x3Initialized();
				const res = solve3x3PhasedFromStickers(stickers);
				self.postMessage({
					id,
					ok: true,
					moves: res.moves,
					phases: res.phases
				});
			}
		} catch (err) {
			self.postMessage({
				id,
				ok: false,
				error: err instanceof Error ? err.message : "Unknown error occurred while solving."
			});
		}
	};
})();
