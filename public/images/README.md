# Kahan photo dalni hai (Where to put images)

Is folder me apni photos daaliye — code me already reference ho chuka hai, bas file yahan rakh dijiye.

## 1. Home page ki photo
Path: `public/images/profile-home.jpg`
(`lib/data.js` me `profile.photoHome` se control hoti hai)

## 2. About page ki photo
Path: `public/images/profile-about.jpg`
(`lib/data.js` me `profile.photoAbout` se control hoti hai)

## 3. Project screenshots
Folder: `public/images/projects/`
Har project ke liye ek image daal ke `lib/data.js` me us project ke andar `image: "/images/projects/your-file.jpg"` likh dijiye.

## 4. Certificate images
Folder: `public/images/certificates/`
Har certificate ke liye image daal ke `lib/data.js` me us certificate ke andar `image: "/images/certificates/your-file.jpg"` likh dijiye.

> Agar koi bhi photo yahan nahi milti (missing rehti hai), toh site automatically fallback kar degi
> (initials ya icon dikha degi) — kuch bhi break nahi hoga.
