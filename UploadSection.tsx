import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Upload, Camera, X, AlertCircle } from 'lucide-react';
import { toast } from 'sonner';

interface UploadSectionProps {
  onImageUpload: (imageData: string) => void;
  uploadedImage: string | null;
}

/**
 * Upload Section Component
 * Medical Minimalism: Clean drag-and-drop interface with camera support
 */
export default function UploadSection({ onImageUpload, uploadedImage }: UploadSectionProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [imageInfo, setImageInfo] = useState<{ size: string; name: string; resolution: string } | null>(null);
  const [showCamera, setShowCamera] = useState(false);
  const [cameraStream, setCameraStream] = useState<MediaStream | null>(null);
  const [facingMode, setFacingMode] = useState<'user' | 'environment'>('environment');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
  const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

  const validateAndProcessImage = (file: File) => {
    // Validate file size
    if (file.size > MAX_FILE_SIZE) {
      toast.error('File size exceeds 10MB limit');
      return;
    }

    // Validate file type
    if (!ALLOWED_TYPES.includes(file.type)) {
      toast.error('Please upload JPG, PNG, or WEBP images');
      return;
    }

    // Read and process image
    const reader = new FileReader();
    reader.onload = (e) => {
      const imageData = e.target?.result as string;
      const img = new Image();
      img.onload = () => {
        setImageInfo({
          size: (file.size / 1024 / 1024).toFixed(2) + ' MB',
          name: file.name,
          resolution: `${img.width} × ${img.height}px`
        });
        onImageUpload(imageData);
        toast.success('Image uploaded successfully');
      };
      img.src = imageData;
    };
    reader.readAsDataURL(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      validateAndProcessImage(files[0]);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.currentTarget.files;
    if (files && files.length > 0) {
      validateAndProcessImage(files[0]);
    }
  };

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode }
      });
      setCameraStream(stream);
      setShowCamera(true);
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (error) {
      toast.error('Unable to access camera. Please check permissions.');
      console.error(error);
    }
  };

  const stopCamera = () => {
    if (cameraStream) {
      cameraStream.getTracks().forEach(track => track.stop());
      setCameraStream(null);
    }
    setShowCamera(false);
  };

  const switchCamera = async () => {
    stopCamera();
    const newMode = facingMode === 'user' ? 'environment' : 'user';
    setFacingMode(newMode);
    
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: newMode }
      });
      setCameraStream(stream);
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (error) {
      toast.error('Unable to switch camera');
      console.error(error);
    }
  };

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const context = canvasRef.current.getContext('2d');
      if (context) {
        canvasRef.current.width = videoRef.current.videoWidth;
        canvasRef.current.height = videoRef.current.videoHeight;
        context.drawImage(videoRef.current, 0, 0);
        
        const imageData = canvasRef.current.toDataURL('image/jpeg');
        setImageInfo({
          size: 'Camera capture',
          name: `capture_${Date.now()}.jpg`,
          resolution: `${canvasRef.current.width} × ${canvasRef.current.height}px`
        });
        onImageUpload(imageData);
        stopCamera();
        toast.success('Photo captured successfully');
      }
    }
  };

  const removeImage = () => {
    onImageUpload('');
    setImageInfo(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  if (uploadedImage && imageInfo) {
    return (
      <Card className="p-8 bg-card border-2 border-border">
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-foreground">Image Preview</h3>
          
          {/* Image Preview */}
          <div className="relative rounded-lg overflow-hidden bg-muted max-h-96">
            <img 
              src={uploadedImage} 
              alt="Uploaded skin image" 
              className="w-full h-auto object-cover"
            />
          </div>

          {/* Image Info */}
          <div className="grid grid-cols-3 gap-4 bg-muted/50 p-4 rounded-lg">
            <div>
              <p className="text-xs text-muted-foreground font-medium">File Name</p>
              <p className="text-sm font-medium text-foreground truncate">{imageInfo.name}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-medium">File Size</p>
              <p className="text-sm font-medium text-foreground">{imageInfo.size}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-medium">Resolution</p>
              <p className="text-sm font-medium text-foreground">{imageInfo.resolution}</p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4">
            <Button
              onClick={() => fileInputRef.current?.click()}
              variant="outline"
              className="flex-1"
            >
              <Upload className="w-4 h-4 mr-2" />
              Change Image
            </Button>
            <Button
              onClick={removeImage}
              variant="outline"
              className="flex-1"
            >
              <X className="w-4 h-4 mr-2" />
              Remove
            </Button>
          </div>
        </div>
      </Card>
    );
  }

  if (showCamera) {
    return (
      <Card className="p-8 bg-card border-2 border-border">
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-foreground">Capture Photo</h3>
          
          {/* Camera View */}
          <div className="relative rounded-lg overflow-hidden bg-black aspect-video">
            <video
              ref={videoRef}
              autoPlay
              playsInline
              className="w-full h-full object-cover"
            />
            <canvas ref={canvasRef} className="hidden" />
          </div>

          {/* Camera Controls */}
          <div className="flex gap-3">
            <Button
              onClick={switchCamera}
              variant="outline"
              className="flex-1"
            >
              <Camera className="w-4 h-4 mr-2" />
              Switch Camera
            </Button>
            <Button
              onClick={capturePhoto}
              className="flex-1 bg-cyan-600 hover:bg-cyan-700 text-white"
            >
              <Camera className="w-4 h-4 mr-2" />
              Capture
            </Button>
            <Button
              onClick={stopCamera}
              variant="outline"
              className="flex-1"
            >
              <X className="w-4 h-4 mr-2" />
              Cancel
            </Button>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`p-12 bg-card border-2 transition-all cursor-pointer ${
        isDragging
          ? 'border-cyan-500 bg-cyan-50 dark:bg-cyan-950'
          : 'border-dashed border-border hover:border-cyan-400'
      }`}
    >
      <div className="space-y-6 text-center">
        {/* Upload Icon */}
        <div className="flex justify-center">
          <div className="w-16 h-16 bg-cyan-100 dark:bg-cyan-900 rounded-full flex items-center justify-center">
            <Upload className="w-8 h-8 text-cyan-600" />
          </div>
        </div>

        {/* Text */}
        <div className="space-y-2">
          <h3 className="text-xl font-bold text-foreground">Upload Skin Image</h3>
          <p className="text-muted-foreground">
            Drag and drop your image here, or click to browse
          </p>
          <p className="text-xs text-muted-foreground">
            Supported formats: JPG, PNG, WEBP (Max 10MB)
          </p>
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-4">
          <Button
            onClick={() => fileInputRef.current?.click()}
            className="bg-cyan-600 hover:bg-cyan-700 text-white px-6"
          >
            <Upload className="w-4 h-4 mr-2" />
            Upload from Gallery
          </Button>
          <Button
            onClick={startCamera}
            variant="outline"
            className="px-6"
          >
            <Camera className="w-4 h-4 mr-2" />
            Open Camera
          </Button>
        </div>

        {/* Hidden File Input */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={handleFileSelect}
          className="hidden"
        />
      </div>
    </Card>
  );
}
