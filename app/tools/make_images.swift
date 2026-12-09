// Makes the iOS app icon (1024x1024) and the launch screen images (2732x2732)
// from the game's own icon and logo. Run from the app folder: swift tools/make_images.swift
import AppKit

func load(_ path: String) -> CGImage {
    guard let img = NSImage(contentsOfFile: path), let cg = img.cgImage(forProposedRect: nil, context: nil, hints: nil)
    else { fatalError("cannot read \(path)") }
    return cg
}
func save(_ ctx: CGContext, _ path: String) {
    let rep = NSBitmapImageRep(cgImage: ctx.makeImage()!)
    try! rep.representation(using: .png, properties: [:])!.write(to: URL(fileURLWithPath: path))
    print("wrote \(path)")
}
func canvas(_ size: Int, _ r: CGFloat, _ g: CGFloat, _ b: CGFloat) -> CGContext {
    // no alpha channel: App Store icons must be opaque
    let ctx = CGContext(data: nil, width: size, height: size, bitsPerComponent: 8, bytesPerRow: 0,
                        space: CGColorSpace(name: CGColorSpace.sRGB)!, bitmapInfo: CGImageAlphaInfo.noneSkipLast.rawValue)!
    ctx.interpolationQuality = .high
    ctx.setFillColor(CGColor(srgbRed: r, green: g, blue: b, alpha: 1))
    ctx.fill(CGRect(x: 0, y: 0, width: size, height: size))
    return ctx
}

let root = "../"
let assets = "ios/App/App/Assets.xcassets/"

// app icon: the 512px game icon scaled to 1024
let icon = canvas(1024, 1, 1, 1)
icon.draw(load(root + "icon-512.png"), in: CGRect(x: 0, y: 0, width: 1024, height: 1024))
save(icon, assets + "AppIcon.appiconset/AppIcon-512@2x.png")

// launch screen: the light logo centred on the page background (#f3f4ef)
let logo = load(root + "logo-light.png")
let splash = canvas(2732, 0xf3 / 255.0, 0xf4 / 255.0, 0xef / 255.0)
let w: CGFloat = 820, h = w * CGFloat(logo.height) / CGFloat(logo.width)
splash.draw(logo, in: CGRect(x: (2732 - w) / 2, y: (2732 - h) / 2, width: w, height: h))
for name in ["splash-2732x2732.png", "splash-2732x2732-1.png", "splash-2732x2732-2.png"] {
    save(splash, assets + "Splash.imageset/" + name)
}
