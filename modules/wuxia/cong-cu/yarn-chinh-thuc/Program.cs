// Bộ chạy Yarn Spinner CHÍNH THỨC (NuGet YarnSpinner 3): biên dịch .yarn, chạy từ một nút, in ra từng dòng JSON.
// dotnet run -- <file.yarn> <nút bắt đầu> <chọn: 0,1,0…>
using System.Text.Encodings.Web; using System.Text.Json; using Yarn; using Yarn.Compiler; using Yarn.Markup;
var kq = Compiler.Compile(CompilationJob.CreateFromFiles(args[0])); var loi = kq.Diagnostics.Where(d => d.Severity == Diagnostic.DiagnosticSeverity.Error).ToList(); if (loi.Count > 0) { foreach (var d in loi) Console.Error.WriteLine(d.ToString()); return 1; }
var tra = new TraLoi(kq, args.Length > 2 ? args[2] : ""); var dl = new Dialogue(new MemoryVariableStore()) { Program = kq.Program, Responder = tra }; tra.DL = dl; dl.LogErrorMessage = m => Console.Error.WriteLine(m); dl.LogDebugMessage = m => { };
await dl.StartDialogue(args.Length > 1 ? args[1] : "Start", CancellationToken.None); TraLoi.In(new { loai = "het", phienBan = typeof(Dialogue).Assembly.GetName().Version?.ToString() }); return 0;
class TraLoi : IDialogueResponder { readonly CompilationResult kq; readonly Queue<int> chon; public Dialogue DL; static readonly JsonSerializerOptions o = new() { Encoder = JavaScriptEncoder.UnsafeRelaxedJsonEscaping }; public static void In(object x) => Console.WriteLine(JsonSerializer.Serialize(x, o));
  public TraLoi(CompilationResult k, string c) { kq = k; chon = new Queue<int>(c.Split(',', StringSplitOptions.RemoveEmptyEntries).Select(int.Parse)); }
  string Chu(Line l) => kq.StringTable.TryGetValue(l.ID, out var s) ? LineParser.ExpandSubstitutions(s.text ?? "", l.Substitutions) : l.ID; string[] The(string id) => kq.StringTable.TryGetValue(id, out var s) ? s.metadata.Where(m => !m.StartsWith("line:") && !m.StartsWith("#line:")).ToArray() : Array.Empty<string>();
  public ValueTask HandleLine(Line l, CancellationToken t) { In(new { loai = "dong", chu = Chu(l), the = The(l.ID) }); return default; }
  public ValueTask HandleCommand(Command c, CancellationToken t) { In(new { loai = "lenh", chu = c.Text }); return default; }
  public ValueTask<int> HandleOptions(OptionSet s, CancellationToken t) { var ds = s.Options.Where(x => x.IsAvailable).ToList(); int i = chon.Count > 0 ? Math.Min(chon.Dequeue(), ds.Count - 1) : 0; In(new { loai = "chon", lua = ds.Select(x => Chu(x.Line)).ToArray(), da = i }); return new ValueTask<int>(ds[i].ID); }
  public ValueTask HandleNodeStart(string n, CancellationToken t) { In(new { loai = "nut", chu = n }); return default; }
  public ValueTask HandleNodeComplete(string n, CancellationToken t) => default; public ValueTask HandleDialogueComplete() => default; public ValueTask PrepareForLines(List<string> l, CancellationToken t) => default;
  public bool CanCallFunction(string n) => false; public ValueTask<IConvertible> InvokeFunction(string n, IConvertible[] p, CancellationToken t) => throw new Exception("không có hàm " + n); }
