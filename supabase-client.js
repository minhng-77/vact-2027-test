/**
 * =============================================================================
 * SUPABASE CLIENT MODULE (supabase-client.js)
 * =============================================================================
 * Đóng gói toàn bộ xác thực người dùng, hồ sơ, kích hoạt mã PRO dùng 1 lần,
 * lưu lịch sử làm bài và bảng quản trị tạo mã (Admin) qua Supabase.
 * An toàn khi mất mạng hoặc SDK chưa tải: Tab 1 & Tab 3 vẫn hoạt động bình thường.
 * =============================================================================
 */

(function (global) {
  "use strict";

  const SUPABASE_URL = "https://plxkhrxnegzwlvaxveko.supabase.co";
  const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_omt_UbiKNY4xUK8wIEDo8Q_pETnRhJf";

  let client = null;

  /** Khởi tạo Supabase client an toàn (không throw nếu offline / thiếu CDN) */
  function getClient() {
    if (client) return client;
    try {
      if (global.supabase && typeof global.supabase.createClient === "function") {
        client = global.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
          auth: {
            persistSession: true,
            autoRefreshToken: true,
            detectSessionInUrl: true
          }
        });
        return client;
      }
    } catch (err) {
      console.warn("Không thể khởi tạo Supabase client:", err);
    }
    return null;
  }

  function isAvailable() {
    return getClient() !== null;
  }

  /** Chuyển đổi thông báo lỗi Supabase sang tiếng Việt dễ hiểu */
  function translateError(err, fallback = "Đã xảy ra lỗi kết nối. Vui lòng thử lại sau.") {
    const raw = (err && (err.message || err.error_description || err.details)) ? String(err.message || err.error_description || err.details) : "";
    const lower = raw.toLowerCase();

    if (!raw) return fallback;
    if (lower.includes("invalid login credentials")) {
      return "Email hoặc mật khẩu không chính xác. Vui lòng kiểm tra lại.";
    }
    if (lower.includes("user already registered") || lower.includes("already been registered")) {
      return "Email này đã được đăng ký tài khoản. Vui lòng chuyển sang tab Đăng nhập.";
    }
    if (lower.includes("password should be at least") || lower.includes("weak password")) {
      return "Mật khẩu phải có ít nhất 6 ký tự.";
    }
    if (lower.includes("invalid email") || lower.includes("unable to validate email")) {
      return "Địa chỉ email không hợp lệ.";
    }
    if (lower.includes("email not confirmed")) {
      return "Tài khoản chưa xác nhận email. Vui lòng kiểm tra hộp thư (hoặc thư rác) để xác nhận.";
    }
    if (lower.includes("rate limit") || lower.includes("too many requests")) {
      return "Bạn thao tác quá nhanh. Vui lòng đợi một lát rồi thử lại.";
    }
    if (lower.includes("failed to fetch") || lower.includes("networkerror") || lower.includes("network")) {
      return "Không thể kết nối máy chủ. Vui lòng kiểm tra kết nối mạng.";
    }
    if (lower.includes("already used") || lower.includes("đã được sử dụng")) {
      return "Mã PRO này đã được sử dụng cho một tài khoản khác.";
    }
    if (lower.includes("not found") || lower.includes("invalid code") || lower.includes("không tồn tại") || lower.includes("không hợp lệ")) {
      return "Mã kích hoạt không hợp lệ hoặc không tồn tại.";
    }
    if (lower.includes("not authorized") || lower.includes("admin")) {
      return "Bạn không có quyền thực hiện thao tác quản trị này.";
    }
    if (lower.includes("permission denied")) {
      return "Chưa được cấp quyền truy cập bảng dữ liệu trên máy chủ (" + raw + ").";
    }
    return raw;
  }

  /** Lấy session / user hiện tại an toàn */
  async function getCurrentUser() {
    const sb = getClient();
    if (!sb) return null;
    try {
      const { data, error } = await sb.auth.getSession();
      if (error || !data || !data.session) return null;
      return data.session.user || null;
    } catch (err) {
      console.warn("Lỗi lấy session:", err);
      return null;
    }
  }

  /** Lắng nghe thay đổi trạng thái đăng nhập */
  function onAuthStateChange(callback) {
    const sb = getClient();
    if (!sb) return { unsubscribe: () => {} };
    try {
      const { data } = sb.auth.onAuthStateChange((event, session) => {
        callback(event, session);
      });
      return data && data.subscription ? data.subscription : { unsubscribe: () => {} };
    } catch (err) {
      console.warn("Lỗi đăng ký onAuthStateChange:", err);
      return { unsubscribe: () => {} };
    }
  }

  /** Đăng ký tài khoản mới */
  async function signUp(fullName, email, password) {
    const sb = getClient();
    if (!sb) {
      return { ok: false, error: "Không thể kết nối dịch vụ tài khoản (đang ngoại tuyến)." };
    }
    const cleanName = String(fullName || "").trim();
    const cleanEmail = String(email || "").trim().toLowerCase();
    const cleanPass = String(password || "");

    if (!cleanName) return { ok: false, error: "Vui lòng nhập họ và tên." };
    if (!cleanEmail || !cleanEmail.includes("@")) return { ok: false, error: "Vui lòng nhập email hợp lệ." };
    if (cleanPass.length < 6) return { ok: false, error: "Mật khẩu phải có ít nhất 6 ký tự." };

    try {
      const { data, error } = await sb.auth.signUp({
        email: cleanEmail,
        password: cleanPass,
        options: {
          data: { full_name: cleanName }
        }
      });
      if (error) {
        return { ok: false, error: translateError(error) };
      }

      const needsEmailConfirm = Boolean(data && data.user && !data.session);
      return {
        ok: true,
        user: data ? data.user : null,
        session: data ? data.session : null,
        needsEmailConfirm,
        message: needsEmailConfirm
          ? "Đăng ký thành công! Vui lòng kiểm tra email để xác nhận tài khoản trước khi đăng nhập."
          : "Đăng ký và đăng nhập thành công!"
      };
    } catch (err) {
      return { ok: false, error: translateError(err) };
    }
  }

  /** Đăng nhập bằng Email + Mật khẩu */
  async function signIn(email, password) {
    const sb = getClient();
    if (!sb) {
      return { ok: false, error: "Không thể kết nối dịch vụ tài khoản (đang ngoại tuyến)." };
    }
    const cleanEmail = String(email || "").trim().toLowerCase();
    const cleanPass = String(password || "");

    if (!cleanEmail || !cleanPass) {
      return { ok: false, error: "Vui lòng nhập đầy đủ email và mật khẩu." };
    }

    try {
      const { data, error } = await sb.auth.signInWithPassword({
        email: cleanEmail,
        password: cleanPass
      });
      if (error) {
        return { ok: false, error: translateError(error) };
      }
      return { ok: true, user: data.user, session: data.session };
    } catch (err) {
      return { ok: false, error: translateError(err) };
    }
  }

  /** Đăng xuất (scope: 'local' chỉ thiết bị này | 'others' tất cả thiết bị khác) */
  async function signOut(scope = "local") {
    const sb = getClient();
    if (!sb) return { ok: true };
    try {
      const validScope = scope === "others" || scope === "global" ? scope : "local";
      const { error } = await sb.auth.signOut({ scope: validScope });
      if (error) return { ok: false, error: translateError(error) };
      return { ok: true };
    } catch (err) {
      return { ok: false, error: translateError(err) };
    }
  }

  /** Lấy hồ sơ người dùng hiện tại từ bảng profiles (kèm is_pro, is_admin, target_score, email_verified) */
  async function getProfile() {
    const sb = getClient();
    if (!sb) return null;
    try {
      const user = await getCurrentUser();
      if (!user) return null;

      const { data, error } = await sb
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .maybeSingle();

      if (error) {
        console.warn("Lỗi truy vấn profiles:", error.message);
      }

      const meta = (user && user.user_metadata) || {};
      const fallbackName =
        meta.full_name ||
        (user.email ? user.email.split("@")[0] : "Học viên");

      const resolvedTarget =
        data && data.target_score != null
          ? Number(data.target_score)
          : meta.target_score != null
          ? Number(meta.target_score)
          : null;

      const emailVerified = Boolean((data && data.email_verified) || meta.vact_email_verified);

      return {
        id: user.id,
        email: user.email || (data && data.email) || "",
        full_name: (data && data.full_name) || fallbackName,
        target_score: resolvedTarget,
        nickname: typeof meta.nickname === "string" ? meta.nickname : "",
        phone: typeof meta.phone === "string" ? meta.phone : "",
        dob: typeof meta.dob === "string" ? meta.dob : "",
        gender: typeof meta.gender === "string" ? meta.gender : "",
        avatar: meta.avatar && typeof meta.avatar === "object" ? meta.avatar : null,
        is_pro: Boolean(data && data.is_pro),
        is_admin: Boolean(data && data.is_admin),
        pro_activated_at: (data && data.pro_activated_at) || null,
        email_verified: emailVerified,
        email_verified_at: (data && data.email_verified_at) || null,
        _error: error ? error.message : null,
        _missingRow: !error && !data
      };
    } catch (err) {
      console.warn("Lỗi getProfile:", err);
      return null;
    }
  }

  /** Cập nhật Tên hiển thị, Điểm mục tiêu & Thông tin cá nhân (lưu cả bảng profiles lẫn Supabase user_metadata) */
  async function updateProfile(fullName, targetScore, extraFields = null) {
    const sb = getClient();
    if (!sb) return { ok: false, error: "Không thể kết nối máy chủ." };
    try {
      const user = await getCurrentUser();
      if (!user) return { ok: false, error: "Bạn chưa đăng nhập." };

      const cleanName = String(fullName || "").trim();
      if (!cleanName) return { ok: false, error: "Tên hiển thị không được để trống." };

      let parsedTarget = null;
      if (targetScore !== "" && targetScore !== null && targetScore !== undefined) {
        const n = Math.round(Number(targetScore));
        if (!Number.isFinite(n) || n < 27 || n > 1200) {
          return { ok: false, error: "Điểm mục tiêu V-ACT phải nằm trong khoảng 27 – 1200." };
        }
        parsedTarget = n;
      }

      const { error } = await sb
        .from("profiles")
        .update({
          full_name: cleanName,
          target_score: parsedTarget
        })
        .eq("id", user.id);

      if (error) return { ok: false, error: translateError(error) };

      // Đồng bộ toàn bộ thông tin cá nhân vào Supabase Auth user_metadata để thoát ra vào lại / đổi máy không bao giờ mất
      const metaUpdate = {
        full_name: cleanName,
        target_score: parsedTarget
      };
      if (extraFields && typeof extraFields === "object") {
        if ("nickname" in extraFields) metaUpdate.nickname = String(extraFields.nickname || "").trim();
        if ("phone" in extraFields) metaUpdate.phone = String(extraFields.phone || "").trim();
        if ("dob" in extraFields) metaUpdate.dob = String(extraFields.dob || "").trim();
        if ("gender" in extraFields) metaUpdate.gender = String(extraFields.gender || "").trim();
        if (extraFields.avatar && typeof extraFields.avatar === "object") {
          const av = extraFields.avatar;
          if (!av.dataUrl || String(av.dataUrl).length <= 45000) {
            metaUpdate.avatar = av;
          }
        }
      }

      const { error: metaErr } = await sb.auth.updateUser({ data: metaUpdate });
      if (metaErr) {
        console.warn("Cảnh báo đồng bộ user_metadata:", metaErr.message);
      }

      const updated = await getProfile();
      return { ok: true, profile: updated };
    } catch (err) {
      return { ok: false, error: translateError(err) };
    }
  }

  /** Lưu cấu hình Avatar vĩnh viễn vào Supabase Auth user_metadata */
  async function updateAvatar(avatarCfg) {
    const sb = getClient();
    if (!sb) return { ok: false, error: "Không thể kết nối máy chủ." };
    try {
      const user = await getCurrentUser();
      if (!user) return { ok: false, error: "Bạn chưa đăng nhập." };
      const safeAvatar = avatarCfg && typeof avatarCfg === "object" ? { ...avatarCfg } : null;
      if (safeAvatar && safeAvatar.dataUrl && String(safeAvatar.dataUrl).length > 45000) {
        return { ok: false, error: "Ảnh đại diện quá dung lượng đồng bộ đám mây." };
      }
      const { error } = await sb.auth.updateUser({ data: { avatar: safeAvatar } });
      if (error) return { ok: false, error: translateError(error) };
      const updated = await getProfile();
      return { ok: true, profile: updated };
    } catch (err) {
      return { ok: false, error: translateError(err) };
    }
  }

  /** Helper gọi RPC với fallback tên tham số khi gặp PGRST202 */
  async function callRpcWithFallback(fnName, paramCandidates) {
    const sb = getClient();
    if (!sb) return { data: null, error: new Error("Không thể kết nối máy chủ.") };

    let lastRes = { data: null, error: null };
    for (const params of paramCandidates) {
      const res = await sb.rpc(fnName, params);
      lastRes = res;
      if (!res.error) return res;
      if (res.error.code !== "PGRST202") {
        return res;
      }
    }
    return lastRes;
  }

  /** Kích hoạt mã PRO dùng 1 lần gắn vào tài khoản đang đăng nhập */
  async function redeemCode(rawCode) {
    const sb = getClient();
    if (!sb) return { ok: false, error: "Không thể kết nối máy chủ." };

    const code = String(rawCode || "").trim().toUpperCase();
    if (!code) {
      return { ok: false, error: "Vui lòng nhập mã kích hoạt PRO." };
    }

    try {
      const user = await getCurrentUser();
      if (!user) {
        return { ok: false, error: "Vui lòng đăng nhập trước khi nhập mã kích hoạt." };
      }

      const { data, error } = await callRpcWithFallback("redeem_activation_code", [
        { p_code: code },
        { input_code: code },
        { code_input: code },
        { code }
      ]);

      if (error) {
        return { ok: false, error: translateError(error) };
      }

      const payload = Array.isArray(data) ? data[0] : data;
      if (payload && typeof payload === "object") {
        if (payload.success === false || payload.ok === false) {
          return {
            ok: false,
            error: translateError({ message: payload.message || payload.error || "Mã kích hoạt không hợp lệ." })
          };
        }
        return {
          ok: true,
          message: payload.message || "Kích hoạt tài khoản PRO thành công!",
          data: payload
        };
      }
      if (payload === false) {
        return { ok: false, error: "Mã kích hoạt không hợp lệ hoặc đã được sử dụng." };
      }

      return { ok: true, message: "Kích hoạt tài khoản PRO thành công!", data: payload };
    } catch (err) {
      return { ok: false, error: translateError(err) };
    }
  }

  /** Lưu lịch sử làm bài (Tab 1 hoặc Tab 2) vào bảng exam_attempts đúng schema SQL */
  async function saveAttempt(payload) {
    const sb = getClient();
    if (!sb) return { ok: false, skipped: true };
    try {
      const user = await getCurrentUser();
      if (!user) return { ok: false, skipped: true };

      const correctCount = Number(payload.score) || 0;
      const totalQuestions = Number(payload.total) || 0;
      const estimatedScore =
        totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 1200) : 0;

      const record = {
        user_id: user.id,
        mode: payload.mode || "quick",
        exam_title: payload.title || "Bài luyện tập V-ACT",
        correct_count: correctCount,
        total_questions: totalQuestions,
        estimated_score: estimatedScore,
        duration_seconds: Number(payload.durationSeconds) || 0,
        section_stats: payload.sectionStats || {}
      };

      const { data, error } = await sb.from("exam_attempts").insert(record).select().maybeSingle();
      if (error) {
        console.warn("Không thể lưu exam_attempts:", error.message);
        return { ok: false, error: translateError(error) };
      }
      return { ok: true, data };
    } catch (err) {
      console.warn("Lỗi saveAttempt:", err);
      return { ok: false, error: translateError(err) };
    }
  }

  /** Lấy lịch sử làm bài của người dùng hiện tại */
  async function listAttempts(limit = 30) {
    const sb = getClient();
    if (!sb) return { ok: false, items: [], error: "Không thể kết nối máy chủ." };
    try {
      const user = await getCurrentUser();
      if (!user) return { ok: true, items: [] };

      const { data, error } = await sb
        .from("exam_attempts")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })
        .limit(limit);

      if (error) return { ok: false, items: [], error: translateError(error) };
      return { ok: true, items: Array.isArray(data) ? data : [] };
    } catch (err) {
      return { ok: false, items: [], error: translateError(err) };
    }
  }

  /** Admin: Tạo hàng loạt mã PRO ngẫu nhiên qua RPC admin_generate_codes */
  async function adminGenerateCodes(count, note = "") {
    const sb = getClient();
    if (!sb) return { ok: false, codes: [], error: "Không thể kết nối máy chủ." };

    const qty = Math.max(1, Math.min(50, Math.round(Number(count) || 1)));
    const cleanNote = String(note || "").trim();

    try {
      const { data, error } = await callRpcWithFallback("admin_generate_codes", [
        { p_count: qty, p_note: cleanNote },
        { count: qty, note: cleanNote }
      ]);

      if (error) {
        return { ok: false, codes: [], error: translateError(error) };
      }

      if (data && typeof data === "object" && !Array.isArray(data) && data.success === false) {
        return { ok: false, codes: [], error: data.message || "Không thể tạo mã PRO." };
      }

      const rawList = Array.isArray(data)
        ? data
        : data && Array.isArray(data.codes)
        ? data.codes
        : [];

      const codes = rawList
        .map((item) => {
          if (typeof item === "string") return { code: item, note: cleanNote };
          return {
            code: item.code || item.activation_code || "",
            note: item.note || cleanNote,
            created_at: item.created_at || null
          };
        })
        .filter((x) => x.code);

      return { ok: true, codes };
    } catch (err) {
      return { ok: false, codes: [], error: translateError(err) };
    }
  }

  /** Admin: Lấy danh sách toàn bộ mã PRO đã tạo qua RPC admin_list_codes */
  async function adminListCodes() {
    const sb = getClient();
    if (!sb) return { ok: false, items: [], error: "Không thể kết nối máy chủ." };
    try {
      const { data, error } = await sb.rpc("admin_list_codes");
      if (error) {
        return { ok: false, items: [], error: translateError(error) };
      }
      if (data && typeof data === "object" && !Array.isArray(data) && data.success === false) {
        return { ok: false, items: [], error: data.message || "Không có quyền truy cập." };
      }

      const list = Array.isArray(data)
        ? data
        : data && Array.isArray(data.data)
        ? data.data
        : [];

      const normalized = list.map((row) => {
        const usedAt = row.used_at || row.redeemed_at || null;
        const usedByEmail = row.used_email || row.used_by_email || row.redeemed_by_email || row.user_email || row.email || null;
        const isUsed =
          typeof row.is_used === "boolean"
            ? row.is_used
            : Boolean(usedAt || row.used_by || row.redeemed_by || row.status === "used");
        return {
          code: row.code || row.activation_code || "",
          note: row.note || "",
          is_used: isUsed,
          used_by_email: usedByEmail,
          used_at: usedAt,
          created_at: row.created_at || null
        };
      });
      return { ok: true, items: normalized };
    } catch (err) {
      return { ok: false, items: [], error: translateError(err) };
    }
  }

  /** Ghi nhận các câu làm sai (chỉ câu đã chọn sai, không gồm câu bỏ trống) qua RPC + fallback upsert trực tiếp */
  async function recordWrongQuestions(items) {
    const sb = getClient();
    if (!sb || !Array.isArray(items) || items.length === 0) return { ok: false, skipped: true };
    try {
      const user = await getCurrentUser();
      if (!user) return { ok: false, skipped: true };

      // Khử trùng theo question_id trong cùng 1 phiên nộp
      const uniqueMap = new Map();
      items.forEach((it) => {
        if (!it || !it.question_id) return;
        const qId = String(it.question_id);
        uniqueMap.set(qId, {
          question_id: qId,
          section: String(it.section || ""),
          subsection: String(it.subsection || ""),
          topic: String(it.topic || ""),
          unit_id: String(it.unit_id || ""),
          exam_title: String(it.exam_title || "")
        });
      });

      const cleanItems = Array.from(uniqueMap.values());
      if (cleanItems.length === 0) return { ok: false, skipped: true };

      const { data, error } = await sb.rpc("record_wrong_questions", { p_items: cleanItems });
      if (!error) {
        return { ok: true, data };
      }

      console.warn("RPC record_wrong_questions lỗi, chuyển sang fallback upsert trực tiếp:", error.message);

      // Fallback: đọc các bản ghi cũ (nếu có) để cộng dồn wrong_count rồi upsert trực tiếp vào public.wrong_questions
      const qIds = cleanItems.map((it) => it.question_id);
      const { data: existingRows } = await sb
        .from("wrong_questions")
        .select("question_id, wrong_count")
        .eq("user_id", user.id)
        .in("question_id", qIds);

      const prevCountMap = new Map();
      (existingRows || []).forEach((row) => {
        prevCountMap.set(String(row.question_id), Number(row.wrong_count) || 0);
      });

      const nowIso = new Date().toISOString();
      const upsertRows = cleanItems.map((it) => ({
        user_id: user.id,
        question_id: it.question_id,
        section: it.section,
        subsection: it.subsection,
        topic: it.topic,
        unit_id: it.unit_id,
        exam_title: it.exam_title,
        wrong_count: (prevCountMap.get(it.question_id) || 0) + 1,
        is_resolved: false,
        last_wrong_at: nowIso
      }));

      const { error: upsertErr } = await sb
        .from("wrong_questions")
        .upsert(upsertRows, { onConflict: "user_id,question_id" });

      if (upsertErr) {
        console.warn("Fallback upsert wrong_questions lỗi:", upsertErr.message);
        return { ok: false, error: translateError(upsertErr) };
      }
      return { ok: true, fallback: true };
    } catch (err) {
      console.warn("Lỗi recordWrongQuestions:", err);
      return { ok: false, error: translateError(err) };
    }
  }

  /** Lấy toàn bộ danh sách câu sai trong bảng public.wrong_questions của người dùng */
  async function listWrongQuestions() {
    const sb = getClient();
    if (!sb) return { ok: false, items: [], error: "Không thể kết nối máy chủ." };
    try {
      const user = await getCurrentUser();
      if (!user) return { ok: false, items: [], error: "Bạn chưa đăng nhập." };

      const { data, error } = await sb
        .from("wrong_questions")
        .select("*")
        .eq("user_id", user.id)
        .order("wrong_count", { ascending: false })
        .order("last_wrong_at", { ascending: false });

      if (error) {
        return { ok: false, items: [], error: translateError(error) };
      }
      return { ok: true, items: Array.isArray(data) ? data : [] };
    } catch (err) {
      return { ok: false, items: [], error: translateError(err) };
    }
  }

  /** Đánh dấu đã khắc phục (is_resolved = true) cho danh sách question_id */
  async function resolveWrongQuestions(questionIds) {
    const sb = getClient();
    if (!sb || !Array.isArray(questionIds) || questionIds.length === 0) {
      return { ok: false, skipped: true };
    }
    try {
      const user = await getCurrentUser();
      if (!user) return { ok: false, error: "Bạn chưa đăng nhập." };

      const ids = [...new Set(questionIds.map((id) => String(id)).filter(Boolean))];
      if (ids.length === 0) return { ok: false, skipped: true };

      const { error } = await sb
        .from("wrong_questions")
        .update({
          is_resolved: true,
          resolved_at: new Date().toISOString()
        })
        .eq("user_id", user.id)
        .in("question_id", ids);

      if (error) {
        return { ok: false, error: translateError(error) };
      }
      return { ok: true, count: ids.length };
    } catch (err) {
      return { ok: false, error: translateError(err) };
    }
  }

  /** Gửi góp ý / báo lỗi lên bảng public.feedback */
  async function submitFeedback({ category, content, pageContext = "" }) {
    const sb = getClient();
    if (!sb) return { ok: false, error: "Không thể kết nối máy chủ." };

    const cleanContent = String(content || "").trim();
    if (cleanContent.length < 5) {
      return { ok: false, error: "Vui lòng nhập nội dung góp ý tối thiểu 5 ký tự." };
    }
    if (cleanContent.length > 1000) {
      return { ok: false, error: "Nội dung góp ý tối đa 1.000 ký tự." };
    }

    try {
      const user = await getCurrentUser();
      const payload = {
        user_id: user ? user.id : null,
        user_email: user ? user.email || null : null,
        category: String(category || "Góp ý tính năng").trim(),
        content: cleanContent,
        page_context: String(pageContext || "").trim()
      };
      const { error } = await sb.from("feedback").insert(payload);
      if (error) {
        return { ok: false, error: translateError(error) };
      }
      return { ok: true };
    } catch (err) {
      return { ok: false, error: translateError(err) };
    }
  }

  /** Đổi mật khẩu tài khoản hiện tại qua Supabase Auth (bắt buộc xác thực mật khẩu hiện tại) */
  async function updatePassword(currentPassword, newPassword) {
    const sb = getClient();
    if (!sb) return { ok: false, error: "Không thể kết nối máy chủ." };

    const cleanCurrent = String(currentPassword || "");
    const cleanPass = String(newPassword || "");

    if (!cleanCurrent) {
      return { ok: false, error: "Vui lòng nhập mật khẩu hiện tại." };
    }
    if (cleanPass.length < 6) {
      return { ok: false, error: "Mật khẩu mới phải có ít nhất 6 ký tự." };
    }
    if (cleanCurrent === cleanPass) {
      return { ok: false, error: "Mật khẩu mới không được trùng với mật khẩu hiện tại." };
    }

    try {
      const user = await getCurrentUser();
      if (!user || !user.email) return { ok: false, error: "Bạn chưa đăng nhập." };

      // Xác thực mật khẩu hiện tại trước khi cho phép đổi mật khẩu mới
      const { error: verifyErr } = await sb.auth.signInWithPassword({
        email: user.email,
        password: cleanCurrent
      });
      if (verifyErr) {
        const vMsg = String(verifyErr.message || "").toLowerCase();
        if (vMsg.includes("rate limit") || vMsg.includes("too many")) {
          return { ok: false, error: "Bạn thử quá nhiều lần. Vui lòng đợi vài phút rồi thử lại." };
        }
        return { ok: false, error: "Mật khẩu hiện tại không đúng. Vui lòng kiểm tra lại." };
      }

      const { error } = await sb.auth.updateUser({ password: cleanPass });
      if (error) {
        const msg = String(error.message || "").toLowerCase();
        if (msg.includes("same password") || msg.includes("different from the old")) {
          return { ok: false, error: "Mật khẩu mới không được trùng với mật khẩu hiện tại." };
        }
        if (msg.includes("reauthentication") || msg.includes("session") || msg.includes("expired")) {
          return { ok: false, error: "Phiên đăng nhập đã cũ. Vui lòng đăng xuất rồi đăng nhập lại trước khi đổi mật khẩu." };
        }
        if (msg.includes("oauth") || msg.includes("provider")) {
          return { ok: false, error: "Tài khoản đăng nhập bằng OAuth không hỗ trợ đổi mật khẩu trực tiếp tại đây." };
        }
        return { ok: false, error: translateError(error) };
      }
      return { ok: true };
    } catch (err) {
      return { ok: false, error: translateError(err) };
    }
  }

  /** Xóa dữ liệu lịch sử làm bài (exam_attempts và/hoặc wrong_questions) — KHÔNG chạm vào profiles/is_pro */
  async function clearLearningHistory({ clearAttempts = true, clearMistakes = false } = {}) {
    const sb = getClient();
    if (!sb) return { ok: false, error: "Không thể kết nối máy chủ." };
    try {
      const user = await getCurrentUser();
      if (!user) return { ok: false, error: "Bạn chưa đăng nhập." };

      if (clearAttempts) {
        const { error: attErr } = await sb
          .from("exam_attempts")
          .delete()
          .eq("user_id", user.id);
        if (attErr) return { ok: false, error: translateError(attErr) };
      }

      if (clearMistakes) {
        const { error: wqErr } = await sb
          .from("wrong_questions")
          .delete()
          .eq("user_id", user.id);
        if (wqErr) return { ok: false, error: translateError(wqErr) };
      }

      return { ok: true };
    } catch (err) {
      return { ok: false, error: translateError(err) };
    }
  }

  /** Gửi liên kết xác nhận đặt lại mật khẩu qua Email (Supabase Auth) */
  async function resetPasswordForEmail(email, redirectTo) {
    const sb = getClient();
    if (!sb) {
      return { ok: false, error: "Không thể kết nối dịch vụ tài khoản (đang ngoại tuyến)." };
    }
    const cleanEmail = String(email || "").trim().toLowerCase();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(cleanEmail)) {
      return { ok: false, error: "Vui lòng nhập địa chỉ email hợp lệ." };
    }

    try {
      const targetRedirect =
        redirectTo ||
        (global.location ? global.location.origin + global.location.pathname : undefined);
      const { error } = await sb.auth.resetPasswordForEmail(cleanEmail, {
        redirectTo: targetRedirect
      });
      if (error) {
        const msg = String(error.message || "").toLowerCase();
        if (
          msg.includes("rate limit") ||
          msg.includes("too many") ||
          msg.includes("over_email_send_rate_limit") ||
          msg.includes("for security purposes") ||
          error.status === 429
        ) {
          return {
            ok: false,
            error: "Bạn vừa gửi yêu cầu gần đây hoặc hệ thống đang bận, vui lòng thử lại sau ít phút."
          };
        }
        return { ok: false, error: translateError(error) };
      }
      return { ok: true };
    } catch (err) {
      return { ok: false, error: translateError(err) };
    }
  }

  /** Hoàn tất đặt mật khẩu mới khi người dùng bấm liên kết PASSWORD_RECOVERY từ Email */
  async function completePasswordRecovery(newPassword) {
    const sb = getClient();
    if (!sb) {
      return { ok: false, error: "Không thể kết nối máy chủ. Vui lòng thử lại sau." };
    }
    const cleanPass = String(newPassword || "");
    if (cleanPass.length < 6) {
      return { ok: false, error: "Mật khẩu mới phải có ít nhất 6 ký tự." };
    }

    try {
      const { error } = await sb.auth.updateUser({ password: cleanPass });
      if (error) {
        const msg = String(error.message || "").toLowerCase();
        if (msg.includes("same password") || msg.includes("different from the old")) {
          return { ok: false, error: "Mật khẩu mới không được trùng với mật khẩu cũ của bạn." };
        }
        if (
          msg.includes("session") ||
          msg.includes("expired") ||
          msg.includes("invalid") ||
          msg.includes("not logged in") ||
          msg.includes("jwt")
        ) {
          return {
            ok: false,
            expired: true,
            error: "Liên kết đặt lại mật khẩu đã hết hạn hoặc không còn hợp lệ. Vui lòng gửi lại email khôi phục mới."
          };
        }
        return { ok: false, error: translateError(error) };
      }
      return { ok: true };
    } catch (err) {
      return { ok: false, error: translateError(err) };
    }
  }

  /** Gửi link xác thực email (hoặc đổi + xác thực sang email mới trước khi khóa cố định) */
  async function sendEmailVerification({ newEmail, currentEmail, redirectTo } = {}) {
    const sb = getClient();
    if (!sb) return { ok: false, error: "Không thể kết nối máy chủ." };
    try {
      const user = await getCurrentUser();
      if (!user) return { ok: false, error: "Bạn chưa đăng nhập." };

      const targetEmail = String(newEmail || currentEmail || user.email || "").trim().toLowerCase();
      const origEmail = String(currentEmail || user.email || "").trim().toLowerCase();
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(targetEmail)) {
        return { ok: false, error: "Vui lòng nhập địa chỉ email hợp lệ." };
      }

      const verifyRedirectUrl =
        redirectTo || window.location.origin + window.location.pathname + "?verify_email=1";

      if (targetEmail !== origEmail) {
        const { error } = await sb.auth.updateUser(
          { email: targetEmail },
          { emailRedirectTo: verifyRedirectUrl }
        );
        if (error) return { ok: false, error: translateError(error) };
        return { ok: true, mode: "email_change", targetEmail };
      }

      const { error } = await sb.auth.signInWithOtp({
        email: origEmail,
        options: {
          shouldCreateUser: false,
          emailRedirectTo: verifyRedirectUrl
        }
      });
      if (error) return { ok: false, error: translateError(error) };
      return { ok: true, mode: "otp_verify", targetEmail: origEmail };
    } catch (err) {
      return { ok: false, error: translateError(err) };
    }
  }

  /** Đánh dấu email đã xác thực thành công trên cả profiles và user_metadata */
  async function markEmailVerified() {
    const sb = getClient();
    if (!sb) return { ok: false, error: "Không thể kết nối máy chủ." };
    try {
      const user = await getCurrentUser();
      if (!user) return { ok: false, error: "Chưa có phiên đăng nhập." };

      const nowIso = new Date().toISOString();
      const updatePayload = {
        email_verified: true,
        email_verified_at: nowIso
      };
      if (user.email) {
        updatePayload.email = user.email;
      }

      const { error: profErr } = await sb
        .from("profiles")
        .update(updatePayload)
        .eq("id", user.id);

      if (profErr) {
        console.warn("Lỗi cập nhật profiles.email_verified:", profErr.message);
      }

      const { error: metaErr } = await sb.auth.updateUser({
        data: { vact_email_verified: true }
      });
      if (metaErr) {
        console.warn("Lỗi cập nhật user_metadata.vact_email_verified:", metaErr.message);
      }

      const updated = await getProfile();
      return { ok: true, email: user.email || "", profile: updated };
    } catch (err) {
      return { ok: false, error: translateError(err) };
    }
  }

  /** Kiểm tra email đã xác thực hay chưa trước khi cho phép gửi mail Quên mật khẩu (RPC) */
  async function checkEmailVerifiedForReset(email) {
    const sb = getClient();
    if (!sb) return { ok: false, verified: false, error: "Không thể kết nối máy chủ." };
    try {
      const cleanEmail = String(email || "").trim().toLowerCase();
      if (!cleanEmail) return { ok: true, verified: false };
      const { data, error } = await sb.rpc("check_email_verified_for_reset", {
        p_email: cleanEmail
      });
      if (error) {
        return { ok: false, verified: false, error: translateError(error) };
      }
      return { ok: true, verified: Boolean(data) };
    } catch (err) {
      return { ok: false, verified: false, error: translateError(err) };
    }
  }

  /** Sinh mã đơn hàng duy nhất VACT + 6 ký tự dễ đọc (loại bỏ 0/O, 1/I) */
  function generatePaymentOrderCode() {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let suffix = "";
    const cryptoObj = global.crypto || global.msCrypto;
    if (cryptoObj && typeof cryptoObj.getRandomValues === "function") {
      const buf = new Uint32Array(6);
      cryptoObj.getRandomValues(buf);
      for (let i = 0; i < 6; i += 1) {
        suffix += chars[buf[i] % chars.length];
      }
    } else {
      for (let i = 0; i < 6; i += 1) {
        suffix += chars[Math.floor(Math.random() * chars.length)];
      }
    }
    return "VACT" + suffix;
  }

  /** Tái sử dụng đơn pending trong 15 phút gần nhất hoặc tạo đơn VietQR mới trên bảng payment_orders */
  async function getOrCreatePaymentOrder(amount = 49000) {
    const sb = getClient();
    if (!sb) return { ok: false, error: "Không thể kết nối máy chủ thanh toán." };
    try {
      const user = await getCurrentUser();
      if (!user) return { ok: false, error: "Bạn chưa đăng nhập." };

      const cutoffIso = new Date(Date.now() - 15 * 60 * 1000).toISOString();
      const { data: existing, error: selErr } = await sb
        .from("payment_orders")
        .select("order_code, amount, status, created_at")
        .eq("user_id", user.id)
        .eq("status", "pending")
        .gte("created_at", cutoffIso)
        .order("created_at", { ascending: false })
        .limit(1)
        .maybeSingle();

      if (!selErr && existing && existing.order_code) {
        return { ok: true, reused: true, order: existing };
      }

      const safeAmount = Math.max(1000, Math.round(Number(amount) || 49000));
      let lastError = null;
      for (let attempt = 0; attempt < 3; attempt += 1) {
        const orderCode = generatePaymentOrderCode();
        const { data: inserted, error: insErr } = await sb
          .from("payment_orders")
          .insert({
            order_code: orderCode,
            user_id: user.id,
            amount: safeAmount,
            status: "pending"
          })
          .select("order_code, amount, status, created_at")
          .single();

        if (!insErr && inserted) {
          return { ok: true, reused: false, order: inserted };
        }
        lastError = insErr;
        if (!insErr || (insErr.code !== "23505" && !String(insErr.message || "").includes("duplicate"))) {
          break;
        }
      }
      return {
        ok: false,
        error: translateError(lastError) || "Không thể khởi tạo đơn thanh toán. Vui lòng thử lại."
      };
    } catch (err) {
      return { ok: false, error: translateError(err) };
    }
  }

  /** Kiểm tra trạng thái đơn thanh toán theo order_code (kèm dự phòng profiles.is_pro) */
  async function checkPaymentOrderStatus(orderCode) {
    const sb = getClient();
    if (!sb) return { ok: false, paid: false, error: "Không thể kết nối máy chủ." };
    try {
      const user = await getCurrentUser();
      if (!user) return { ok: false, paid: false, error: "Phiên đăng nhập đã hết hạn." };

      let orderStatus = "pending";
      if (orderCode) {
        const { data: orderRow } = await sb
          .from("payment_orders")
          .select("order_code, status")
          .eq("order_code", String(orderCode).trim())
          .eq("user_id", user.id)
          .maybeSingle();
        if (orderRow && orderRow.status) {
          orderStatus = String(orderRow.status).toLowerCase();
        }
      }

      if (orderStatus === "paid") {
        return { ok: true, paid: true, status: "paid" };
      }

      const { data: profRow } = await sb
        .from("profiles")
        .select("is_pro")
        .eq("id", user.id)
        .maybeSingle();

      if (profRow && profRow.is_pro) {
        return { ok: true, paid: true, status: "paid" };
      }

      return { ok: true, paid: false, status: orderStatus };
    } catch (err) {
      return { ok: false, paid: false, error: translateError(err) };
    }
  }

  global.VACT_SUPABASE = {
    isAvailable,
    getCurrentUser,
    onAuthStateChange,
    signUp,
    signIn,
    signOut,
    resetPasswordForEmail,
    completePasswordRecovery,
    sendEmailVerification,
    markEmailVerified,
    checkEmailVerifiedForReset,
    getOrCreatePaymentOrder,
    checkPaymentOrderStatus,
    getProfile,
    updateProfile,
    updateAvatar,
    updatePassword,
    submitFeedback,
    clearLearningHistory,
    redeemCode,
    saveAttempt,
    listAttempts,
    recordWrongQuestions,
    listWrongQuestions,
    resolveWrongQuestions,
    adminGenerateCodes,
    adminListCodes
  };
})(window);
