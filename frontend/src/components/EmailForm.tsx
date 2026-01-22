import { useRef, useState, useEffect } from 'react';
import { sendEmail } from '../api/emailService';
import { CatchError } from '../lib/CatchError';

const EmailForm = () => {

  const editorRef = useRef<HTMLTextAreaElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState('');
  const [isError, setIsError] = useState(false);

  const [visible, setVisible] = useState(true);
  const [minimized, setMinimized] = useState(false);
  const [maximized, setMaximized] = useState(false);

  const [showCc, setShowCc] = useState(false);
  const [showBcc, setShowBcc] = useState(false);

  const [showLinkBox, setShowLinkBox] = useState(false);
  const [linkText, setLinkText] = useState('');
  const [linkUrl, setLinkUrl] = useState('');

  const [fileName, setFileName] = useState<string | null>(null);


  useEffect(() => {
    if (!result) return;

    const timer = setTimeout(() => {
      setResult('');
      setIsError(false);
    }, 4000);

    return () => clearTimeout(timer);
  }, [result]);


  const applyBold = () => {
    const textarea = editorRef.current;
    if (!textarea) return;

    const { selectionStart, selectionEnd, value } = textarea;

    if (selectionStart === selectionEnd) return;

    textarea.setRangeText(
      `**${value.substring(selectionStart, selectionEnd)}**`,
      selectionStart,
      selectionEnd,
      'end'
    );

    textarea.focus();
  };

  const insertLink = () => {
    const textarea = editorRef.current;
    if (!textarea || !linkUrl.trim()) return;

    const text = linkText.trim() || 'link';
    const markdown = `[${text}](${linkUrl.trim()})`;

    textarea.setRangeText(
      markdown,
      textarea.selectionStart,
      textarea.selectionEnd,
      'end'
    );

    textarea.focus();
    setShowLinkBox(false);
    setLinkText('');
    setLinkUrl('');
  };


  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (loading) return;

    setLoading(true);
    setResult('');
    setIsError(false);

    try {
      const formData = new FormData(e.currentTarget);

      const res = await sendEmail(formData);

      setResult(res.message || 'Email sent successfully');

      formRef.current?.reset();
      if (editorRef.current) editorRef.current.value = '';

      setFileName(null);
      setShowCc(false);
      setShowBcc(false);

    } catch (error) {
      setIsError(true);
      setResult(CatchError(error));
    } finally {
      setLoading(false);
    }
  };

  if (!visible) return null;

  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">

      <div
        className={`bg-white shadow-2xl rounded-lg overflow-hidden transition-all
        ${maximized ? 'w-full h-full fixed inset-0 rounded-none' : 'w-full max-w-xl'}
        `}
      >

        <div className="bg-gray-100 px-4 py-2 flex justify-between items-center text-sm font-semibold border-b">
          <span>New Message</span>

          <div className="flex gap-3 text-lg">
            <button onClick={() => setMinimized(!minimized)}>—</button>
            <button onClick={() => setMaximized(!maximized)}>▢</button>
            <button onClick={() => setVisible(false)}>✕</button>
          </div>
        </div>

        {!minimized && (

          <form ref={formRef} onSubmit={handleSubmit}>

            <div className="flex items-center border-b px-3 py-2">
              <span className="w-10 text-gray-500 text-sm">To</span>

              <input
                name="to"
                required
                placeholder="Recipients"
                className="flex-1 outline-none text-sm"
              />

              <div className="flex gap-2 text-blue-600 text-sm ml-2">
                <button type="button" onClick={() => setShowCc(!showCc)}>Cc</button>
                <button type="button" onClick={() => setShowBcc(!showBcc)}>Bcc</button>
              </div>
            </div>

            {showCc && (
              <div className="flex items-center border-b px-3 py-2">
                <span className="w-10 text-gray-500 text-sm">Cc</span>
                <input name="cc" className="flex-1 outline-none text-sm" />
              </div>
            )}

            {showBcc && (
              <div className="flex items-center border-b px-3 py-2">
                <span className="w-10 text-gray-500 text-sm">Bcc</span>
                <input name="bcc" className="flex-1 outline-none text-sm" />
              </div>
            )}

            <div className="flex items-center border-b px-3 py-2">
              <span className="w-10 text-gray-500 text-sm">Sub</span>
              <input
                name="subject"
                required
                placeholder="Subject"
                className="flex-1 outline-none text-sm"
              />
            </div>

            <div className="px-3 py-3">
              <textarea
                ref={editorRef}
                name="message"
                required
                rows={8}
                placeholder="Compose your email..."
                className="w-full outline-none resize-none text-sm"
                onFocus={() => {
                  setShowCc(false);
                  setShowBcc(false);
                }}
                onKeyDown={(e) => {
                  if (e.ctrlKey && e.key === 'Enter') {
                    formRef.current?.requestSubmit();
                  }
                }}
              />
            </div>

            <div className="flex justify-between items-center px-3 py-2 border-t bg-gray-50">

              <div className="flex gap-4 text-sm items-center">

                <button type="button" onClick={applyBold} className="font-bold">
                  B
                </button>

                <button
                  type="button"
                  onClick={() => setShowLinkBox(true)}
                  className="underline"
                >
                  Link
                </button>

                <label className="cursor-pointer flex items-center gap-1">
                  📎
                  <input
                    type="file"
                    name="attachment"
                    accept=".pdf,.png,.jpg,.jpeg"
                    hidden
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      setFileName(file ? file.name : null);
                    }}
                  />
                </label>

                {fileName && (
                  <span className="text-xs text-gray-600 truncate max-w-[120px]">
                    {fileName}
                  </span>
                )}

              </div>

              <button
                type="submit"
                disabled={loading}
                className={`bg-blue-600 hover:bg-blue-700 text-white px-6 py-1.5 rounded-full text-sm font-medium
                ${loading && 'opacity-60 cursor-not-allowed'}`}
              >
                {loading ? 'Sending...' : 'Send'}
              </button>

            </div>

          </form>
        )}

        {result && (
          <div
            className={`text-center text-sm py-1
            ${isError ? 'text-red-600' : 'text-green-600'}`}
          >
            {result}
          </div>
        )}

      </div>

      {showLinkBox && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">

          <div className="bg-white p-4 rounded-lg w-80 shadow-lg">

            <h3 className="font-semibold mb-3">Insert Link</h3>

            <input
              placeholder="Text"
              value={linkText}
              onChange={(e) => setLinkText(e.target.value)}
              className="border w-full p-2 mb-2"
            />

            <input
              placeholder="URL"
              value={linkUrl}
              onChange={(e) => setLinkUrl(e.target.value)}
              className="border w-full p-2 mb-3"
            />

            <div className="flex justify-end gap-2">

              <button onClick={() => setShowLinkBox(false)}>
                Cancel
              </button>

              <button
                onClick={insertLink}
                className="bg-blue-600 text-white px-3 py-1 rounded"
              >
                Insert
              </button>

            </div>

          </div>

        </div>
      )}

    </div>
  );
};

export default EmailForm;
