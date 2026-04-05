import { Button, Checkbox, Label, TextInput } from "flowbite-react";

export default function FormAddress() {
  return (
    <div className="p-10">
      <form className="flex max-w-md flex-col gap-4">
        <div>
          <div className="mb-2 block">
            <Label htmlFor="email2">Alamat Email</Label>
          </div>
          <TextInput  required shadow />
        </div>
        <div className="flex gap-2">
          <div>
            <div className="mb-2 block">
              <Label htmlFor="email2">Nama Depan</Label>
            </div>
            <TextInput id="email2" type="email" required shadow />
          </div>
          <div>
            <div className="mb-2 block">
              <Label htmlFor="email2">Nama Belakang</Label>
            </div>
            <TextInput id="email2" type="email" required shadow />
          </div>
        </div>
        <div>
          <div className="mb-2 block">
            <Label  htmlFor="email2">Alamat Jalan</Label>
          </div>
          <TextInput required shadow />
        </div>
        <div>
          <div className="mb-2 block">
            <Label  htmlFor="email2">Kota</Label>
          </div>
          <TextInput  required shadow />
        </div>
        <div className="flex gap-2">
          <div>
            <div className="mb-2 block">
              <Label htmlFor="email2">Provinsi</Label>
            </div>
            <TextInput id="email2" type="email" required shadow />
          </div>
          <div>
            <div className="mb-2 block">
              <Label htmlFor="email2">Kode Pos</Label>
            </div>
            <TextInput id="email2" type="email" required shadow />
          </div>
        </div>
        <div>
          <div className="mb-2 block">
            <Label  htmlFor="email2">No.Telp</Label>
          </div>
          <TextInput  required shadow />
        </div>
        <div className="flex items-center gap-2">
          <Checkbox id="agree" />
          <Label htmlFor="agree" className="flex">
            alamat telah sesuai
          </Label>
        </div>
      </form>
    </div>
  );
}
