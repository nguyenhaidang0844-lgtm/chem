/* Công nghệ 12 · Điện – điện tử · Chương 7 Điện tử tương tự (Bài 18–20). Tên chương/bài phải trùng js/cn/books.js.
   Nguồn: lí thuyết Bài 18–19 (vietjack.me), câu hỏi SGK Bài 19 (vietjack.com). Bài 20 là thực hành, viết theo nguyên lí chung. */
CN.chapter({
  book: 'cn12-ddt', ch: 7, title: 'Điện tử tương tự',
  lead: 'Tín hiệu tương tự và các mạch xử lí (khuếch đại, điều chế, giải điều chế biên độ); khuếch đại thuật toán với các mạch đảo, không đảo, cộng, trừ, so sánh; thực hành khuếch đại đảo.',
  lessons: [
    {
      no: 18, title: 'Giới thiệu về điện tử tương tự',
      aim: 'Học xong bài này em cần: nêu khái niệm, phân loại tín hiệu tương tự; trình bày công dụng của mạch khuếch đại điện áp, mạch điều chế và giải điều chế biên độ.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Âm thanh qua micro thành điện áp lên xuống liên tục. Muốn gửi đi xa, ta <b>khuếch đại</b> nó, <b>cưỡi</b> nó lên sóng cao tần (điều chế) rồi bên nhận <b>tách</b> nó ra (giải điều chế).</div>

<h3>I. Tín hiệu tương tự</h3>
<div class="box"><p><b>Tín hiệu tương tự</b> là tín hiệu có <b>biên độ biến đổi liên tục</b> theo thời gian.</p></div>
<ul>
<li><b>Tuần hoàn:</b> lặp lại sau mỗi chu kì, tiêu biểu là hình sin, đặc trưng bởi <b>biên độ, tần số, góc pha</b>.</li>
<li><b>Không tuần hoàn:</b> không lặp lại, ví dụ tín hiệu giọng nói.</li>
</ul>
<div class="eq">u(t) = U<sub>0</sub> sin(2πft + φ)<span class="nm">U<sub>0</sub>: biên độ · f: tần số · φ: pha ban đầu · T = 1/f</span></div>

<h3>II. Một số mạch xử lí tín hiệu tương tự</h3>
<div class="tbl"><table>
<thead><tr><th>Mạch</th><th>Công dụng</th><th>Ứng dụng</th></tr></thead>
<tbody>
<tr><td><b>Khuếch đại biên độ điện áp</b></td><td>Biên độ tín hiệu ra <b>lớn hơn</b> tín hiệu vào, giữ nguyên dạng</td><td>Máy tăng âm</td></tr>
<tr><td><b>Điều chế biên độ (AM)</b></td><td>Làm <b>biên độ sóng mang</b> biến đổi theo tín hiệu mang thông tin</td><td>Phát thanh AM, một số bộ đàm</td></tr>
<tr><td><b>Giải điều chế biên độ</b></td><td><b>Khôi phục</b> tín hiệu mang thông tin ban đầu</td><td>Máy thu AM</td></tr>
</tbody></table></div>
<figure class="fig"><svg viewBox="0 0 360 250" width="360" role="img" aria-label="Tín hiệu thông tin, sóng mang và sóng điều chế biên độ">
<g stroke="#b8a8ae" stroke-width="1"><path d="M60 36 H345 M60 104 H345 M60 196 H345"/></g>
<path d="M60 36 L63 34 L66 32.1 L69 30.1 L72 28.3 L75 26.5 L78 24.8 L81 23.2 L84 21.7 L87 20.4 L90 19.3 L93 18.3 L96 17.4 L99 16.8 L102 16.3 L105 16.1 L108 16 L111 16.1 L114 16.5 L117 17 L120 17.7 L123 18.6 L126 19.6 L129 20.8 L132 22.2 L135 23.7 L138 25.3 L141 27.1 L144 28.9 L147 30.8 L150 32.7 L153 34.7 L156 36.7 L159 38.6 L162 40.6 L165 42.5 L168 44.3 L171 46.1 L174 47.8 L177 49.3 L180 50.7 L183 52 L186 53.1 L189 54 L192 54.8 L195 55.4 L198 55.8 L201 56 L204 56 L207 55.8 L210 55.4 L213 54.8 L216 54 L219 53.1 L222 52 L225 50.7 L228 49.3 L231 47.8 L234 46.1 L237 44.3 L240 42.5 L243 40.6 L246 38.6 L249 36.7 L252 34.7 L255 32.7 L258 30.8 L261 28.9 L264 27.1 L267 25.3 L270 23.7 L273 22.2 L276 20.8 L279 19.6 L282 18.6 L285 17.7 L288 17 L291 16.5 L294 16.1 L297 16 L300 16.1 L303 16.3 L306 16.8 L309 17.4 L312 18.3 L315 19.3 L318 20.4 L321 21.7 L324 23.2 L327 24.8 L330 26.5 L333 28.3 L336 30.1 L339 32.1 L342 34 L345 36" stroke="#9b1c40" stroke-width="2.5" fill="none"/>
<path d="M60 104 L61.5 95.4 L63 88.9 L64.5 86.1 L66 87.5 L67.5 92.9 L69 101 L70.5 109.8 L72 117.2 L73.5 121.4 L75 121.4 L76.5 117.2 L78 109.8 L79.5 101 L81 92.9 L82.5 87.5 L84 86.1 L85.5 88.9 L87 95.4 L88.5 104 L90 112.6 L91.5 119.1 L93 121.9 L94.5 120.5 L96 115.1 L97.5 107 L99 98.2 L100.5 90.8 L102 86.6 L103.5 86.6 L105 90.8 L106.5 98.2 L108 107 L109.5 115.1 L111 120.5 L112.5 121.9 L114 119.1 L115.5 112.6 L117 104 L118.5 95.4 L120 88.9 L121.5 86.1 L123 87.5 L124.5 92.9 L126 101 L127.5 109.8 L129 117.2 L130.5 121.4 L132 121.4 L133.5 117.2 L135 109.8 L136.5 101 L138 92.9 L139.5 87.5 L141 86.1 L142.5 88.9 L144 95.4 L145.5 104 L147 112.6 L148.5 119.1 L150 121.9 L151.5 120.5 L153 115.1 L154.5 107 L156 98.2 L157.5 90.8 L159 86.6 L160.5 86.6 L162 90.8 L163.5 98.2 L165 107 L166.5 115.1 L168 120.5 L169.5 121.9 L171 119.1 L172.5 112.6 L174 104 L175.5 95.4 L177 88.9 L178.5 86.1 L180 87.5 L181.5 92.9 L183 101 L184.5 109.8 L186 117.2 L187.5 121.4 L189 121.4 L190.5 117.2 L192 109.8 L193.5 101 L195 92.9 L196.5 87.5 L198 86.1 L199.5 88.9 L201 95.4 L202.5 104 L204 112.6 L205.5 119.1 L207 121.9 L208.5 120.5 L210 115.1 L211.5 107 L213 98.2 L214.5 90.8 L216 86.6 L217.5 86.6 L219 90.8 L220.5 98.2 L222 107 L223.5 115.1 L225 120.5 L226.5 121.9 L228 119.1 L229.5 112.6 L231 104 L232.5 95.4 L234 88.9 L235.5 86.1 L237 87.5 L238.5 92.9 L240 101 L241.5 109.8 L243 117.2 L244.5 121.4 L246 121.4 L247.5 117.2 L249 109.8 L250.5 101 L252 92.9 L253.5 87.5 L255 86.1 L256.5 88.9 L258 95.4 L259.5 104 L261 112.6 L262.5 119.1 L264 121.9 L265.5 120.5 L267 115.1 L268.5 107 L270 98.2 L271.5 90.8 L273 86.6 L274.5 86.6 L276 90.8 L277.5 98.2 L279 107 L280.5 115.1 L282 120.5 L283.5 121.9 L285 119.1 L286.5 112.6 L288 104 L289.5 95.4 L291 88.9 L292.5 86.1 L294 87.5 L295.5 92.9 L297 101 L298.5 109.8 L300 117.2 L301.5 121.4 L303 121.4 L304.5 117.2 L306 109.8 L307.5 101 L309 92.9 L310.5 87.5 L312 86.1 L313.5 88.9 L315 95.4 L316.5 104 L318 112.6 L319.5 119.1 L321 121.9 L322.5 120.5 L324 115.1 L325.5 107 L327 98.2 L328.5 90.8 L330 86.6 L331.5 86.6 L333 90.8 L334.5 98.2 L336 107 L337.5 115.1 L339 120.5 L340.5 121.9 L342 119.1 L343.5 112.6 L345 104" stroke="#2a0a14" stroke-width="1.5" fill="none"/>
<path d="M60 196 L61.2 187.7 L62.4 180.3 L63.6 175 L64.8 172.8 L66 174.3 L67.2 179.3 L68.4 187.2 L69.6 196.8 L70.8 206.7 L72 215.3 L73.2 221.2 L74.4 223.2 L75.6 221 L76.8 214.8 L78 205.3 L79.2 194.1 L80.4 182.8 L81.6 173.3 L82.8 167.1 L84 165.4 L85.2 168.4 L86.4 175.9 L87.6 186.7 L88.8 199.2 L90 211.4 L91.2 221.5 L92.4 227.7 L93.6 229 L94.8 225.2 L96 216.7 L97.2 204.9 L98.4 191.5 L99.6 178.7 L100.8 168.6 L102 162.6 L103.2 161.9 L104.4 166.4 L105.6 175.6 L106.8 188.1 L108 201.7 L109.2 214.5 L110.4 224.3 L111.6 229.7 L112.8 229.9 L114 224.7 L115.2 215.2 L116.4 202.7 L117.6 189.3 L118.8 177.1 L120 168 L121.2 163.3 L122.4 163.7 L123.6 169.2 L124.8 178.7 L126 190.7 L127.2 203.3 L128.4 214.5 L129.6 222.6 L130.8 226.5 L132 225.5 L133.2 220 L134.4 210.9 L135.6 199.8 L136.8 188.5 L138 178.6 L139.2 171.8 L140.4 168.8 L141.6 170.2 L142.8 175.5 L144 183.7 L145.2 193.5 L146.4 203.3 L147.6 211.6 L148.8 217.1 L150 219.2 L151.2 217.6 L152.4 212.8 L153.6 205.7 L154.8 197.4 L156 189.3 L157.2 182.7 L158.4 178.4 L159.6 177.1 L160.8 178.7 L162 182.9 L163.2 188.8 L164.4 195.4 L165.6 201.8 L166.8 206.9 L168 210 L169.2 210.8 L170.4 209.3 L171.6 205.9 L172.8 201.2 L174 196 L175.2 191.2 L176.4 187.4 L177.6 185.1 L178.8 184.7 L180 186 L181.2 188.7 L182.4 192.4 L183.6 196.3 L184.8 200 L186 202.9 L187.2 204.5 L188.4 204.8 L189.6 203.7 L190.8 201.6 L192 198.7 L193.2 195.5 L194.4 192.5 L195.6 190.2 L196.8 188.8 L198 188.5 L199.2 189.4 L200.4 191.3 L201.6 193.8 L202.8 196.7 L204 199.5 L205.2 201.8 L206.4 203.2 L207.6 203.5 L208.8 202.7 L210 200.8 L211.2 198.1 L212.4 194.9 L213.6 191.8 L214.8 189.2 L216 187.6 L217.2 187.2 L218.4 188.1 L219.6 190.4 L220.8 193.8 L222 197.7 L223.2 201.6 L224.4 204.8 L225.6 206.9 L226.8 207.3 L228 206 L229.2 202.9 L230.4 198.5 L231.6 193.4 L232.8 188.3 L234 184.2 L235.2 181.7 L236.4 181.3 L237.6 183.3 L238.8 187.4 L240 193.3 L241.2 199.9 L242.4 206.3 L243.6 211.5 L244.8 214.5 L246 214.6 L247.2 211.8 L248.4 206.2 L249.6 198.7 L250.8 190.4 L252 182.5 L253.2 176.4 L254.4 173.2 L255.6 173.4 L256.8 177.3 L258 184.3 L259.2 193.5 L260.4 203.5 L261.6 212.7 L262.8 219.6 L264 223 L265.2 222.2 L266.4 217.3 L267.6 208.7 L268.8 197.9 L270 186.5 L271.2 176.2 L272.4 168.7 L273.6 165.4 L274.8 166.9 L276 172.9 L277.2 182.8 L278.4 194.9 L279.6 207.5 L280.8 218.5 L282 226.1 L283.2 229.1 L284.4 227 L285.6 220 L286.8 209.1 L288 196 L289.2 182.8 L290.4 171.6 L291.6 164.1 L292.8 161.5 L294 164.4 L295.2 172.1 L296.4 183.7 L297.6 197.1 L298.8 210.4 L300 221.5 L301.2 228.5 L302.4 230.4 L303.6 227 L304.8 218.8 L306 207.1 L307.2 193.8 L308.4 180.9 L309.6 170.6 L310.8 164.3 L312 163 L313.2 166.9 L314.4 175.2 L315.6 186.5 L316.8 199.2 L318 211.1 L319.2 220.4 L320.4 225.7 L321.6 226.3 L322.8 222.3 L324 214.3 L325.2 203.7 L326.4 192.2 L327.6 181.7 L328.8 173.6 L330 169.3 L331.2 169.3 L332.4 173.3 L333.6 180.7 L334.8 190.1 L336 200.1 L337.2 209 L338.4 215.6 L339.6 218.9 L340.8 218.5 L342 214.7 L343.2 208.2 L344.4 200.2" stroke="#2a0a14" stroke-width="1.5" fill="none"/>
<path d="M60 175 L64 173.2 L68 171.4 L72 169.7 L76 168.1 L80 166.6 L84 165.3 L88 164.1 L92 163.1 L96 162.3 L100 161.8 L104 161.4 L108 161.4 L112 161.5 L116 161.9 L120 162.5 L124 163.3 L128 164.4 L132 165.6 L136 167 L140 168.5 L144 170.1 L148 171.9 L152 173.6 L156 175.5 L160 177.2 L164 179 L168 180.7 L172 182.3 L176 183.7 L180 185 L184 186.2 L188 187.1 L192 187.8 L196 188.3 L200 188.6 L204 188.6 L208 188.4 L212 188 L216 187.3 L220 186.4 L224 185.3 L228 184.1 L232 182.7 L236 181.1 L240 179.4 L244 177.7 L248 175.9 L252 174.1 L256 172.3 L260 170.6 L264 168.9 L268 167.3 L272 165.9 L276 164.7 L280 163.6 L284 162.7 L288 162 L292 161.6 L296 161.4 L300 161.4 L304 161.7 L308 162.2 L312 162.9 L316 163.8 L320 165 L324 166.3 L328 167.7 L332 169.3 L336 171 L340 172.8 L344 174.5" stroke="#c8301a" stroke-width="1.8" stroke-dasharray="5 4" fill="none"/>
<path d="M60 217 L64 218.8 L68 220.6 L72 222.3 L76 223.9 L80 225.4 L84 226.7 L88 227.9 L92 228.9 L96 229.7 L100 230.2 L104 230.6 L108 230.6 L112 230.5 L116 230.1 L120 229.5 L124 228.7 L128 227.6 L132 226.4 L136 225 L140 223.5 L144 221.9 L148 220.1 L152 218.4 L156 216.5 L160 214.8 L164 213 L168 211.3 L172 209.7 L176 208.3 L180 207 L184 205.8 L188 204.9 L192 204.2 L196 203.7 L200 203.4 L204 203.4 L208 203.6 L212 204 L216 204.7 L220 205.6 L224 206.7 L228 207.9 L232 209.3 L236 210.9 L240 212.6 L244 214.3 L248 216.1 L252 217.9 L256 219.7 L260 221.4 L264 223.1 L268 224.7 L272 226.1 L276 227.3 L280 228.4 L284 229.3 L288 230 L292 230.4 L296 230.6 L300 230.6 L304 230.3 L308 229.8 L312 229.1 L316 228.2 L320 227 L324 225.7 L328 224.3 L332 222.7 L336 221 L340 219.2 L344 217.5" stroke="#c8301a" stroke-width="1.8" stroke-dasharray="5 4" fill="none"/>
<g font-size="13" font-weight="800" fill="#2a0a14"><text x="8" y="40">U<tspan font-size="10" dy="3">m</tspan></text><text x="8" y="108">U<tspan font-size="10" dy="3">c</tspan></text><text x="8" y="200">U<tspan font-size="10" dy="3">AM</tspan></text></g>
<g font-size="11" font-weight="700" fill="#9b1c40"><text x="60" y="12">tín hiệu thông tin (tần số thấp)</text><text x="60" y="80">sóng mang (tần số cao)</text><text x="60" y="151">sóng điều biên: đường bao theo U<tspan font-size="9" dy="2">m</tspan></text></g>
</svg></figure>

<h3>III. Hệ thống truyền âm thanh tương tự</h3>
<div class="eq">Âm thanh → Micro → Khuếch đại → Điều chế → Máy phát<span class="nm">bên phát: biến đổi, khuếch đại, gắn lên sóng mang</span></div>
<div class="eq">Máy thu → Giải điều chế → Khuếch đại công suất → Loa<span class="nm">bên thu: tách tín hiệu âm rồi khuếch đại đủ mạnh cho loa</span></div>

<div class="key"><b class="lbl">Ghi nhớ</b><b>Tương tự = biên độ liên tục</b>. Điều chế: gắn tin lên <b>sóng mang</b>; giải điều chế: <b>lấy tin ra</b>.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Điều chế biên độ làm thay đổi <b>biên độ</b> sóng mang, tần số sóng mang giữ nguyên. Radio <b>FM</b> là điều chế <b>tần số</b>, không phải AM.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Mạch giải điều chế đơn giản (tách sóng đường bao) gồm <b>diode</b> cắt nửa chu kì âm và mạch <b>RC</b> lọc bỏ thành phần cao tần, còn lại đường bao là tín hiệu âm. AM đơn giản, truyền xa nhưng <b>dễ bị nhiễu</b> hơn FM.</div>
`,
      ex: [
        { q: 'Một tín hiệu sin có chu kì 1 ms, biên độ 0,1 V. Viết biểu thức (pha ban đầu bằng 0).',
          a: '<p>f = 1/T = 1000 Hz. u(t) = <b>0,1 sin(2000πt)</b> (V).</p>' },
        { q: 'Vì sao phải điều chế tín hiệu âm thanh lên sóng cao tần trước khi phát đi xa?',
          a: '<p>Sóng cao tần bức xạ và truyền đi xa được bằng anten kích thước hợp lí; mỗi đài dùng một tần số sóng mang khác nhau nên không lẫn nhau và máy thu chọn được đài.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Tín hiệu tương tự có đặc điểm', o: ['chỉ nhận hai mức 0 và 1.', 'biên độ biến đổi liên tục theo thời gian.', 'luôn không đổi.', 'chỉ tồn tại trong máy tính.'], a: 1, why: 'Đúng định nghĩa.' },
        { t: 'mc', lv: 1, q: 'Tín hiệu hình sin được đặc trưng bởi', o: ['biên độ, tần số, góc pha.', 'tốc độ bit, khoảng bit.', 'số chân và kiểu vỏ.', 'khối lượng và thể tích.'], a: 0, why: 'Ba thông số của sóng sin.' },
        { t: 'mc', lv: 2, q: 'Mạch làm biên độ sóng mang thay đổi theo tín hiệu mang thông tin là mạch', o: ['giải điều chế biên độ.', 'chỉnh lưu cầu.', 'ổn áp.', 'điều chế biên độ.'], a: 3, why: 'Định nghĩa điều chế biên độ.' },
        { t: 'mc', lv: 2, q: 'Trong hệ thống truyền âm thanh, khối đứng ngay sau micro thường là', o: ['loa.', 'giải điều chế.', 'khuếch đại.', 'máy thu.'], a: 2, why: 'Tín hiệu micro nhỏ, phải khuếch đại trước.' },
        { t: 'mc', lv: 3, q: 'Máy tăng âm nhận tín hiệu 20 mV và cho ra 2 V cùng dạng. Hệ số khuếch đại điện áp là', o: ['10.', '100.', '40.', '1000.'], a: 1, fix: 1, why: 'G = 2 V / 0,02 V = 100.' },
        { t: 'tf', lv: 2, q: 'Xét điều chế và giải điều chế biên độ.', it: [
          ['Giải điều chế nhằm khôi phục tín hiệu mang thông tin ban đầu.', 1, 'Đúng.'],
          ['Trong điều chế AM, tần số sóng mang thay đổi theo âm thanh.', 0, 'Sai. Biên độ thay đổi, tần số giữ nguyên.'],
          ['Tín hiệu giọng nói là tín hiệu tương tự không tuần hoàn.', 1, 'Đúng.'],
          ['Mạch khuếch đại điện áp làm giảm biên độ tín hiệu.', 0, 'Sai. Làm tăng biên độ.']
        ] }
      ]
    },
    {
      no: 19, title: 'Khuếch đại thuật toán',
      aim: 'Học xong bài này em cần: nêu khái niệm, kí hiệu, nguyên lí của khuếch đại thuật toán; vẽ, tính điện áp ra của các mạch khuếch đại đảo, không đảo, cộng, trừ, so sánh.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Op-amp khuếch đại <b>hiệu</b> hai điện áp vào cực mạnh. Muốn "thuần hoá" thành hệ số mong muốn thì đưa <b>phản hồi âm</b> bằng điện trở; không phản hồi thì nó thành <b>mạch so sánh</b>.</div>

<h3>I. Giới thiệu chung</h3>
<div class="box"><p><b>Khuếch đại thuật toán (op-amp)</b> là <b>mạch tích hợp</b> có <b>hai lối vào</b> (đảo "−", không đảo "+"), <b>một lối ra</b> và <b>hệ số khuếch đại rất lớn</b> (có thể tới 10<sup>6</sup>).</p></div>
<div class="eq">U<sub>ra</sub> = A · (U<sup>+</sup> − U<sup>−</sup>)<span class="nm">cấp nguồn đối xứng ±U<sub>CC</sub>; U<sub>ra</sub> không vượt quá nguồn</span></div>

<h3>II. Các mạch cơ bản</h3>
<h4>1. Khuếch đại đảo (tín hiệu ra ngược pha)</h4>
<figure class="fig"><svg viewBox="0 -6 360 196" width="360" role="img" aria-label="Mạch khuếch đại đảo dùng khuếch đại thuật toán">
<path d="M170 50 V150 L262 100 Z" fill="#ffe6ee" stroke="#2a0a14" stroke-width="2.5"/>
<path d="M20 75 H60 M110 75 H170 M140 75 V25 H180 M230 25 H294 V100 M262 100 H335 M170 125 H140 V162" stroke="#2a0a14" stroke-width="2.5" fill="none"/>
<g fill="#ffd166" stroke="#2a0a14" stroke-width="2"><rect x="60" y="67" width="50" height="16"/><rect x="180" y="17" width="50" height="16"/></g>
<path d="M126 162 H154 M131 169 H149 M136 176 H144" stroke="#2a0a14" stroke-width="2.5"/>
<g fill="#2a0a14"><circle cx="140" cy="75" r="4"/><circle cx="294" cy="100" r="4"/><circle cx="20" cy="75" r="4"/><circle cx="335" cy="100" r="4"/></g>
<g font-size="14" font-weight="800" fill="#2a0a14" text-anchor="middle"><text x="180" y="80">−</text><text x="180" y="130">+</text><text x="85" y="60">R<tspan font-size="10" dy="3">1</tspan></text><text x="205" y="12">R<tspan font-size="10" dy="3">2</tspan></text><text x="34" y="98">U<tspan font-size="10" dy="3">vào</tspan></text><text x="320" y="86">U<tspan font-size="10" dy="3">ra</tspan></text></g>
</svg></figure>
<div class="eq">U<sub>ra</sub> = −(R<sub>2</sub>/R<sub>1</sub>) · U<sub>vào</sub><span class="nm">độ lớn hệ số khuếch đại G = R<sub>2</sub>/R<sub>1</sub></span></div>
<h4>2. Khuếch đại không đảo (tín hiệu ra cùng pha)</h4>
<figure class="fig"><svg viewBox="0 0 360 200" width="360" role="img" aria-label="Mạch khuếch đại không đảo dùng khuếch đại thuật toán">
<path d="M170 50 V150 L262 100 Z" fill="#ffe6ee" stroke="#2a0a14" stroke-width="2.5"/>
<path d="M20 75 H170 M170 125 H110 M60 125 H34 V152 M130 125 V178 H180 M230 178 H294 V100 M262 100 H335" stroke="#2a0a14" stroke-width="2.5" fill="none"/>
<g fill="#ffd166" stroke="#2a0a14" stroke-width="2"><rect x="60" y="117" width="50" height="16"/><rect x="180" y="170" width="50" height="16"/></g>
<path d="M20 152 H48 M25 159 H43 M30 166 H38" stroke="#2a0a14" stroke-width="2.5"/>
<g fill="#2a0a14"><circle cx="130" cy="125" r="4"/><circle cx="294" cy="100" r="4"/><circle cx="20" cy="75" r="4"/><circle cx="335" cy="100" r="4"/></g>
<g font-size="14" font-weight="800" fill="#2a0a14" text-anchor="middle"><text x="180" y="80">+</text><text x="180" y="130">−</text><text x="85" y="110">R<tspan font-size="10" dy="3">1</tspan></text><text x="205" y="164">R<tspan font-size="10" dy="3">2</tspan></text><text x="40" y="62">U<tspan font-size="10" dy="3">vào</tspan></text><text x="320" y="86">U<tspan font-size="10" dy="3">ra</tspan></text></g>
</svg></figure>
<div class="eq">U<sub>ra</sub> = (1 + R<sub>2</sub>/R<sub>1</sub>) · U<sub>vào</sub><span class="nm">hệ số khuếch đại G = 1 + R<sub>2</sub>/R<sub>1</sub> ≥ 1</span></div>

<h4>3. Cộng, trừ, so sánh</h4>
<div class="tbl"><table>
<thead><tr><th>Mạch</th><th>Điện áp ra</th><th>Điều kiện</th></tr></thead>
<tbody>
<tr><td><b>Cộng đảo</b></td><td>U<sub>ra</sub> = −R<sub>f</sub>(U<sub>1</sub>/R<sub>1</sub> + U<sub>2</sub>/R<sub>2</sub>)</td><td>các tín hiệu cùng vào cực đảo</td></tr>
<tr><td><b>Cộng không đảo</b></td><td>U<sub>ra</sub> = (1 + R<sub>f</sub>/R<sub>g</sub>)·(U<sub>1</sub> + U<sub>2</sub>)/2</td><td>R<sub>1</sub> = R<sub>2</sub> nối vào cực +</td></tr>
<tr><td><b>Trừ</b></td><td>U<sub>ra</sub> = (R<sub>2</sub>/R<sub>1</sub>)·(U<sub>2</sub> − U<sub>1</sub>)</td><td>R<sub>1</sub> = R<sub>3</sub>, R<sub>2</sub> = R<sub>4</sub></td></tr>
<tr><td><b>So sánh đảo</b></td><td>U<sub>vào</sub> &gt; U<sub>ngưỡng</sub> → ≈ −U<sub>CC</sub>; ngược lại ≈ +U<sub>CC</sub></td><td>tín hiệu vào cực −, ngưỡng vào cực +</td></tr>
<tr><td><b>So sánh không đảo</b></td><td>U<sub>vào</sub> &gt; U<sub>ngưỡng</sub> → ≈ +U<sub>CC</sub>; ngược lại ≈ −U<sub>CC</sub></td><td>tín hiệu vào cực +, ngưỡng vào cực −</td></tr>
</tbody></table></div>

<div class="key"><b class="lbl">Ghi nhớ</b>Đảo: <b>−R<sub>2</sub>/R<sub>1</sub></b>. Không đảo: <b>1 + R<sub>2</sub>/R<sub>1</sub></b>. So sánh: <b>không có phản hồi</b>, ngõ ra chỉ ở hai mức.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Quên dấu trừ ở mạch đảo, cộng đảo. Quên số <b>1</b> ở mạch không đảo. Kết quả tính vượt ±U<sub>CC</sub> thì thực tế ngõ ra <b>bão hoà</b> ở gần mức nguồn.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Op-amp lí tưởng có phản hồi âm: dòng vào bằng 0 và <b>U<sup>+</sup> ≈ U<sup>−</sup></b>. Ở mạch đảo, cực − là "đất ảo": U<sub>vào</sub>/R<sub>1</sub> = −U<sub>ra</sub>/R<sub>2</sub>, suy ra ngay công thức. Mạch đệm (R<sub>2</sub> = 0, R<sub>1</sub> hở) có G = 1.</div>
`,
      ex: [
        { q: 'Mạch khuếch đại đảo có R1 = 1 kΩ, R2 = 10 kΩ. Tín hiệu vào hình sin biên độ 100 mV. Tìm hệ số khuếch đại và tín hiệu ra.',
          a: '<p>G = R<sub>2</sub>/R<sub>1</sub> = <b>10</b>. Tín hiệu ra là sin cùng tần số, biên độ <b>1 V</b>, <b>ngược pha</b> với tín hiệu vào.</p>' },
        { q: 'Mạch cộng đảo có Rf = 3 kΩ, R1 = 1 kΩ, R2 = 1,5 kΩ. Tính Ura khi U1 = 1,5 V, U2 = 2 V.',
          a: '<p>U<sub>ra</sub> = −3·(1,5/1 + 2/1,5) = −(4,5 + 4) = <b>−8,5 V</b>.</p>' },
        { q: 'Mạch trừ có R1 = R3 = 2 kΩ, R2 = R4 = 10 kΩ; U1 = 1 V, U2 = 2 V. Tính Ura. Nếu U2 = 5 V với nguồn ±12 V thì sao?',
          a: '<p>U<sub>ra</sub> = 5·(2 − 1) = <b>5 V</b>. Với U<sub>2</sub> = 5 V công thức cho 20 V, vượt nguồn nên thực tế ngõ ra <b>bão hoà</b> ở khoảng gần +12 V.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Khuếch đại thuật toán có', o: ['một lối vào, hai lối ra.', 'hai lối vào, một lối ra.', 'ba lối vào, ba lối ra.', 'không có lối vào.'], a: 1, why: 'Hai lối vào đảo, không đảo và một lối ra.' },
        { t: 'mc', lv: 1, q: 'Mạch khuếch đại không đảo cho tín hiệu ra', o: ['ngược pha với tín hiệu vào.', 'lệch pha 90°.', 'cùng pha với tín hiệu vào.', 'không phụ thuộc tín hiệu vào.'], a: 2, why: 'Tên gọi: không đảo pha.' },
        { t: 'mc', lv: 2, q: 'Mạch khuếch đại không đảo có R1 = 2 kΩ, R2 = 18 kΩ, Uvào = 0,3 V. Ura bằng', o: ['−2,7 V.', '2,7 V.', '3,0 V.', '3,3 V.'], a: 2, fix: 1, why: '(1 + 18/2) × 0,3 = 3,0 V.' },
        { t: 'mc', lv: 2, q: 'Mạch khuếch đại đảo muốn có G = 20 với R1 = 5 kΩ thì R2 bằng', o: ['100 kΩ.', '0,25 kΩ.', '25 kΩ.', '95 kΩ.'], a: 0, why: 'R2 = G × R1 = 100 kΩ.' },
        { t: 'mc', lv: 3, q: 'Mạch so sánh đảo, nguồn ±12 V, ngưỡng 3 V. Khi Uvào = 2,5 V thì Ura xấp xỉ', o: ['−12 V.', '0 V.', '2,5 V.', '+12 V.'], a: 3, fix: 1, why: 'Uvào nhỏ hơn ngưỡng, mạch đảo cho mức cao.' },
        { t: 'mc', lv: 3, q: 'Mạch cộng không đảo có R1 = R2 = 1 kΩ, Rf = Rg = 10 kΩ, U1 = 1 V, U2 = 5 V. Ura bằng', o: ['3 V.', '6 V.', '12 V.', '−6 V.'], a: 1, why: 'U+ = (1 + 5)/2 = 3 V; nhân (1 + 1) được 6 V.' },
        { t: 'tf', lv: 2, q: 'Xét khuếch đại thuật toán.', it: [
          ['Op-amp khuếch đại hiệu điện áp giữa hai lối vào.', 1, 'Đúng.'],
          ['Mạch so sánh dùng op-amp thường có điện trở phản hồi âm lớn.', 0, 'Sai. Mạch so sánh không dùng phản hồi âm.'],
          ['Hệ số khuếch đại của mạch không đảo luôn không nhỏ hơn 1.', 1, 'Đúng vì G = 1 + R2/R1.'],
          ['Điện áp ra có thể lớn gấp nhiều lần điện áp nguồn cấp.', 0, 'Sai. Bị giới hạn bởi nguồn.']
        ] }
      ]
    },
    {
      no: 20, title: 'Thực hành: Mạch khuếch đại đảo',
      aim: 'Học xong bài này em cần: lắp ráp mạch khuếch đại đảo dùng IC khuếch đại thuật toán; đo, so sánh hệ số khuếch đại thực tế với lí thuyết.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Lắp op-amp với hai điện trở, đưa sóng sin nhỏ vào, nhìn trên máy hiện sóng: sóng ra <b>to hơn đúng R<sub>2</sub>/R<sub>1</sub> lần</b> và <b>lộn ngược</b>.</div>
<p><i>Linh kiện cụ thể theo SGK; dưới đây trình bày quy trình chung để ôn tập.</i></p>

<h3>I. Chuẩn bị</h3>
<ul>
<li>IC khuếch đại thuật toán (ví dụ <b>741</b> hoặc <b>LM358</b>), điện trở R<sub>1</sub> = 1 kΩ, R<sub>2</sub> = 10 kΩ (thêm vài giá trị để so sánh).</li>
<li>Nguồn một chiều <b>đối xứng</b> (ví dụ ±12 V), máy phát tín hiệu, <b>máy hiện sóng</b>, đồng hồ vạn năng, bo mạch thử, dây nối.</li>
</ul>
<div class="tbl narrow"><table>
<thead><tr><th>Chân IC 741</th><th>Chức năng</th></tr></thead>
<tbody>
<tr><td>2</td><td>Lối vào đảo (−)</td></tr>
<tr><td>3</td><td>Lối vào không đảo (+)</td></tr>
<tr><td>4</td><td>Nguồn −U<sub>CC</sub></td></tr>
<tr><td>6</td><td>Lối ra</td></tr>
<tr><td>7</td><td>Nguồn +U<sub>CC</sub></td></tr>
</tbody></table></div>

<h3>II. Quy trình</h3>
<div class="tbl"><table>
<thead><tr><th>Bước</th><th>Việc làm</th></tr></thead>
<tbody>
<tr><td><b>1</b></td><td>Đọc, đo kiểm tra điện trở; xác định chân IC theo vết khuyết</td></tr>
<tr><td><b>2</b></td><td>Lắp mạch: R<sub>1</sub> từ tín hiệu vào tới chân 2, R<sub>2</sub> từ chân 6 về chân 2, chân 3 nối đất</td></tr>
<tr><td><b>3</b></td><td>Kiểm tra kĩ rồi mới cấp nguồn đối xứng</td></tr>
<tr><td><b>4</b></td><td>Đưa sóng sin nhỏ (ví dụ 100 mV, 1 kHz); hiển thị đồng thời lối vào và lối ra</td></tr>
<tr><td><b>5</b></td><td>Đo biên độ, tính G<sub>đo</sub> = U<sub>ra</sub>/U<sub>vào</sub>, so với R<sub>2</sub>/R<sub>1</sub>; thay R<sub>2</sub> và lặp lại</td></tr>
<tr><td><b>6</b></td><td>Tăng dần biên độ vào đến khi đỉnh sóng ra bị <b>cắt phẳng</b> (bão hoà); ghi nhận xét, thu dọn</td></tr>
</tbody></table></div>

<div class="key"><b class="lbl">Ghi nhớ</b>Hai dấu hiệu mạch đúng: <b>ngược pha</b> và <b>G ≈ R<sub>2</sub>/R<sub>1</sub></b> (lệch trong giới hạn sai số điện trở).</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Cấp nhầm cực nguồn có thể làm hỏng IC. Không nối chung đất giữa nguồn, máy phát và máy hiện sóng thì đo sai.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Với R<sub>1</sub>, R<sub>2</sub> sai số ±5 %, G đo có thể lệch tới khoảng ±10 %. Muốn tín hiệu ra không méo: G·U<sub>0</sub> phải nhỏ hơn mức bão hoà (thấp hơn U<sub>CC</sub> vài vôn với 741).</div>
`,
      ex: [
        { q: 'R1 = 2,2 kΩ, R2 = 22 kΩ, nguồn ±12 V (bão hoà khoảng ±10,5 V). Biên độ vào tối đa để tín hiệu ra không méo là bao nhiêu?',
          a: '<p>G = 10. Cần 10·U<sub>0</sub> ≤ 10,5 V nên <b>U<sub>0</sub> ≤ 1,05 V</b>.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Dụng cụ dùng để quan sát dạng tín hiệu vào và ra là', o: ['ampe kìm.', 'bút thử điện.', 'máy hiện sóng.', 'thước kẹp.'], a: 2, why: 'Máy hiện sóng hiển thị dạng sóng.' },
        { t: 'mc', lv: 1, q: 'Trong mạch khuếch đại đảo, chân không đảo của op-amp thường được', o: ['nối đất.', 'nối lối ra.', 'để hở.', 'nối nguồn dương.'], a: 0, why: 'Cực + nối đất, tín hiệu vào cực −.' },
        { t: 'mc', lv: 2, q: 'Đo được Uvào = 0,2 V, Ura = 1,9 V (ngược pha) với R1 = 1 kΩ, R2 = 10 kΩ. Nhận xét đúng là', o: ['mạch sai hoàn toàn.', 'G đo 9,5 phù hợp lí thuyết trong sai số.', 'G đo bằng 19.', 'tín hiệu ra phải cùng pha.'], a: 1, why: '1,9/0,2 = 9,5, gần 10.' },
        { t: 'mc', lv: 3, q: 'Đỉnh sóng ra bị cắt phẳng khi tăng biên độ vào là do', o: ['tần số quá thấp.', 'điện trở R1 bằng 0.', 'máy hiện sóng hỏng.', 'ngõ ra bão hoà gần điện áp nguồn.'], a: 3, why: 'Ra không vượt được mức nguồn.' },
        { t: 'mc', lv: 2, q: 'Muốn tăng hệ số khuếch đại của mạch đảo từ 10 lên 22 khi giữ R1 = 1 kΩ, cần thay R2 bằng', o: ['1 kΩ.', '21 kΩ.', '22 kΩ.', '220 kΩ.'], a: 2, fix: 1, why: 'R2 = G × R1 = 22 kΩ.' },
        { t: 'tf', lv: 2, q: 'Xét thực hành khuếch đại đảo.', it: [
          ['Cần kiểm tra kĩ mạch trước khi cấp nguồn.', 1, 'Đúng.'],
          ['Tăng R2 (giữ R1) thì hệ số khuếch đại giảm.', 0, 'Sai. G = R2/R1 tăng.'],
          ['Tín hiệu ra của mạch đảo ngược pha tín hiệu vào.', 1, 'Đúng.'],
          ['Có thể cấp nguồn cho IC theo cực tính tuỳ ý.', 0, 'Sai. Phải đúng cực, sai có thể hỏng IC.']
        ] }
      ]
    }
  ]
});
