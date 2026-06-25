import React, { useState, useRef } from 'react';
import { 
  UploadCloud, 
  FileText, 
  Check, 
  ShieldAlert, 
  Info, 
  Lock, 
  ArrowRight,
  Eye,
  Video
} from 'lucide-react';
import { LeakItem, UserSession } from '../types';

interface UploadPageProps {
  onPublish: (newLeak: Omit<LeakItem, 'id' | 'timestamp' | 'upvotes' | 'hasUpvoted' | 'comments' | 'shares' | 'verified'>) => void;
  currentUser: UserSession | null;
}

export default function UploadPage({ onPublish, currentUser }: UploadPageProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Exam Leaks');
  const [isAnonymous, setIsAnonymous] = useState(true);
  const [dragActive, setDragActive] = useState(false);
  
  // Simulated media selection
  const [selectedFile, setSelectedFile] = useState<{
    name: string;
    size: string;
    type: 'image' | 'video';
    previewUrl: string;
    hash: string;
  } | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const categories = [
    'Exam Leaks', 
    'Infrastructure Failure', 
    'Grading Scams', 
    'Faculty Shortages'
  ];

  // Pre-configured mock leaked files that students can quickly "auto-fill" or simulate
  const mockTemplateFiles = [
    {
      name: 'leaked_physics_paper_q6_to_q12.png',
      size: '1.4 MB',
      type: 'image' as const,
      previewUrl: '/src/assets/images/leaked_exam_doc_1782384712062.jpg',
      hash: 'sha256-a9fbc741d723ea88b6f3c1d942e1a90d981b2f0a1c6e88ff2011'
    },
    {
      name: 'hall_c_exam_cheating_evidence.mp4',
      size: '14.2 MB',
      type: 'video' as const,
      previewUrl: '/src/assets/images/exam_cheating_video_1782384731487.jpg',
      hash: 'sha256-3c99f82d1c25f46a6f1d94ef3d21c0ea928b1a3d90f2390a42'
    }
  ];

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      simulateFileSelection(file.name, file.size, file.type);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      simulateFileSelection(file.name, file.size, file.type);
    }
  };

  const simulateFileSelection = (fileName: string, fileSizeRaw: number | string, fileType: string) => {
    const isVideo = fileType.includes('video') || fileName.endsWith('.mp4') || fileName.endsWith('.mov');
    const formattedSize = typeof fileSizeRaw === 'number' 
      ? `${(fileSizeRaw / (1024 * 1024)).toFixed(1)} MB` 
      : fileSizeRaw;
    
    // Generate simulated SHA-256 hash for secure atmosphere
    const randomHash = 'sha256-' + Array.from({length: 48}, () => Math.floor(Math.random()*16).toString(16)).join('');

    setSelectedFile({
      name: fileName,
      size: formattedSize,
      type: isVideo ? 'video' : 'image',
      previewUrl: isVideo 
        ? '/src/assets/images/exam_cheating_video_1782384731487.jpg' 
        : 'https://picsum.photos/seed/uploaded/800/600',
      hash: randomHash
    });
  };

  const selectMockTemplate = (index: number) => {
    const template = mockTemplateFiles[index];
    setSelectedFile({
      name: template.name,
      size: template.size,
      type: template.type,
      previewUrl: template.previewUrl,
      hash: template.hash
    });
  };

  const clearSelectedFile = () => {
    setSelectedFile(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;

    // Safety checks
    if (!isAnonymous) {
      alert("WARNING: Anonymity mode is deactivated. In order to guarantee student safety and avoid university lawsuits, we strongly recommend posting anonymously.");
      return;
    }

    // Prepare published items
    onPublish({
      title: title.trim(),
      description: description.trim(),
      category: category,
      user: currentUser ? currentUser.alias : 'Anonymous Whistleblower',
      userBadge: currentUser ? 'Verified Student' : `Guest Anon #${Math.floor(Math.random() * 900) + 100}`,
      mediaUrl: selectedFile?.previewUrl,
      mediaType: selectedFile?.type,
      anonymityScore: isAnonymous ? 100 : 45
    });

    // Reset states
    setTitle('');
    setDescription('');
    setSelectedFile(null);
    setIsAnonymous(true);
  };

  return (
    <div className="w-full max-w-md mx-auto px-4 pt-4 pb-28">
      {/* Dynamic Header */}
      <div className="mb-4">
        <h2 className="font-display font-bold text-xl text-white">Upload Studio</h2>
        <p className="text-xs text-gray-400 mt-1">Submit high-stakes academic files or leak evidence anonymously.</p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        
        {/* Title Input field */}
        <div className="flex flex-col gap-1.5">
          <label className="text-[10px] font-mono text-gray-400 uppercase tracking-wider">Issue Title</label>
          <input 
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., Mathematics Sem 3 Exam distributed 1 hour before scheduled time"
            className="w-full bg-dark-card border border-dark-border rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-neon placeholder:text-gray-500 font-sans"
          />
        </div>

        {/* Category dropdown selector */}
        <div className="flex flex-col gap-1.5">
          <label className="text-[10px] font-mono text-gray-400 uppercase tracking-wider">Department Category</label>
          <select 
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full bg-dark-card border border-dark-border text-xs text-white rounded-xl p-3.5 focus:outline-none focus:border-neon font-sans"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        {/* Description Textarea */}
        <div className="flex flex-col gap-1.5">
          <label className="text-[10px] font-mono text-gray-400 uppercase tracking-wider font-semibold">Provide Evidence / Describe the Issue</label>
          <textarea 
            required
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={4}
            placeholder="Provide comprehensive details about what took place. Include dates, specific centers, professor details, and timeline evidence. Keep your writing generic to ensure you don't accidentally reveal your own identity."
            className="w-full bg-dark-card border border-dark-border rounded-xl p-4 text-xs text-white focus:outline-none focus:border-neon placeholder:text-gray-500 font-sans leading-relaxed"
          />
        </div>

        {/* Secure Media Drag and Drop box */}
        <div className="flex flex-col gap-2">
          <label className="text-[10px] font-mono text-gray-400 uppercase tracking-wider">Attach Leaked Media Documents</label>
          
          <div 
            onDragEnter={handleDrag}
            onDragOver={handleDrag}
            onDragLeave={handleDrag}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`border-2 border-dashed rounded-2xl p-6 text-center cursor-pointer transition-all flex flex-col items-center gap-2 ${
              dragActive 
                ? 'border-neon bg-neon/5' 
                : 'border-dark-border bg-dark-card hover:border-neon/30 hover:bg-dark-card/60'
            }`}
          >
            <input 
              type="file"
              ref={fileInputRef}
              onChange={handleFileInput}
              accept="image/*,video/*"
              className="hidden"
            />

            {selectedFile ? (
              <div className="flex flex-col items-center gap-2 w-full" onClick={(e) => e.stopPropagation()}>
                <div className="p-3 bg-neon/10 border border-neon/20 text-neon rounded-full">
                  {selectedFile.type === 'video' ? <Video className="w-6 h-6" /> : <FileText className="w-6 h-6" />}
                </div>
                <div className="max-w-[85%]">
                  <p className="text-xs font-mono font-bold text-white truncate">{selectedFile.name}</p>
                  <p className="text-[9px] text-gray-400 font-mono mt-0.5">{selectedFile.size} • Hash verified</p>
                </div>
                
                {/* Simulated Cryptographic Hash Badge */}
                <div className="w-full bg-[#121213] border border-dark-border p-2 rounded-lg mt-1 text-[8px] font-mono text-gray-500 break-all select-all">
                  SHA-256: <span className="text-neon">{selectedFile.hash}</span>
                </div>

                <button 
                  type="button"
                  onClick={clearSelectedFile}
                  className="mt-2 text-[10px] font-mono text-red-400 hover:underline cursor-pointer"
                >
                  Remove attached file
                </button>
              </div>
            ) : (
              <>
                <div className="p-3.5 bg-dark-border/40 border border-dark-border rounded-xl text-gray-400 group-hover:text-neon">
                  <UploadCloud className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-white">Drag & drop files here, or <span className="text-neon">browse</span></p>
                  <p className="text-[9px] text-gray-500 font-mono mt-1 uppercase">Images or MP4 Videos supported</p>
                </div>
              </>
            )}
          </div>

          {/* Quick attach preset files */}
          {!selectedFile && (
            <div className="bg-dark-card border border-dark-border/60 p-3 rounded-xl">
              <span className="text-[9px] font-mono text-gray-400 block mb-2 uppercase tracking-wide">Quick Attach Simulated Media</span>
              <div className="flex flex-col gap-1.5">
                {mockTemplateFiles.map((template, idx) => (
                  <button
                    key={template.name}
                    type="button"
                    onClick={() => selectMockTemplate(idx)}
                    className="w-full text-left bg-dark-border/40 hover:bg-dark-border/80 border border-dark-border/20 px-3 py-2 rounded-lg text-xs font-mono flex items-center justify-between cursor-pointer group text-gray-300 hover:text-white"
                  >
                    <span className="truncate max-w-[80%] flex items-center gap-1.5">
                      {template.type === 'video' ? <Video className="w-3.5 h-3.5 text-gray-400" /> : <FileText className="w-3.5 h-3.5 text-gray-400" />}
                      {template.name}
                    </span>
                    <span className="text-[9px] text-neon group-hover:underline">Attach</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Anonymity mandatory safety toggle switch */}
        <div className="bg-dark-card border border-dark-border rounded-2xl p-4 flex flex-col gap-2 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Lock className="w-4 h-4 text-neon" />
              <span className="text-xs font-bold text-white">Post 100% Anonymously (Hide my IP and Identity)</span>
            </div>
            
            {/* Custom interactive toggle switch */}
            <button
              type="button"
              onClick={() => setIsAnonymous(!isAnonymous)}
              className={`w-11 h-6 flex items-center rounded-full p-1 transition-all cursor-pointer ${
                isAnonymous ? 'bg-neon' : 'bg-red-900/30 border border-red-500/20'
              }`}
            >
              <div 
                className={`bg-[#121212] w-4 h-4 rounded-full shadow-md transform transition-all duration-300 ${
                  isAnonymous ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          <p className="text-[10px] text-gray-400 leading-relaxed">
            When enabled, our secure proxy scrubs all client metadata, EXIF details from uploaded pictures, and your IP address before routing traffic. Leaving this activated ensures total impunity from university disciplinary actions.
          </p>

          {!isAnonymous && (
            <div className="bg-red-950/20 border border-red-500/30 rounded-lg p-2.5 flex items-start gap-2 mt-1">
              <ShieldAlert className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
              <span className="text-[9px] text-red-400 leading-normal font-mono">
                CRITICAL WARNING: Disabling this option exposes your digital signature, making you vulnerable to tracking. Maintain anon status!
              </span>
            </div>
          )}
        </div>

        {/* Publish Button */}
        <button
          type="submit"
          className="w-full bg-neon text-black font-display font-bold text-sm py-3.5 rounded-xl hover:bg-neon/90 shadow-lg shadow-neon/15 hover:shadow-neon/25 transition-all duration-200 cursor-pointer flex items-center justify-center gap-1.5 active:scale-95"
        >
          <span>Publish Securely</span>
          <ArrowRight className="w-4 h-4 stroke-[2.5]" />
        </button>

        {/* Safety Disclaimer */}
        <div className="flex items-start gap-1.5 text-[9px] text-gray-500 leading-normal font-sans">
          <Info className="w-3.5 h-3.5 text-gray-600 shrink-0 mt-0.5" />
          <span>All documents uploaded to Leak It are secured locally before hashing. By publishing, you represent that the leak exposes material public interest irregularities.</span>
        </div>

      </form>
    </div>
  );
}
