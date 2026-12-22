
import { useState } from 'react'
import Button from '../../Components/UI/Button'
import FormField, { inputClass } from '../../Components/UI/FormField'
import Select from '../../Components/UI/Select'
import { panelClass } from '../../Components/UI/uiClasses'
import { toast } from 'react-toastify'
import { regProperty } from '../../service/allAPI'
import { useNavigate } from 'react-router-dom'

function AddProperty() {
    const navigate = useNavigate()
    // fetch owner id from localstorage
    const id = JSON.parse(localStorage.getItem('logby'))?.id
    const [form, setForm] = useState({
        title: '',
        category: '',
        ownerId: id,
        configuration: '',
        locality: '',
        furnishing: '',
        rent: '',
        deposit: '',
        agreementPeriod: '',
        availableFrom: '',
        bedrooms: '',
        bathrooms: '',
        maxOccupants: '',
        areaSqft: '',
        amenities: [],
        imageUrl: '',
        description: '',
    })

        // amenities handle
    const handleAmenity = (name) => {
        if (form.amenities.includes(name)) {
            setForm({
                ...form,
                amenities: form.amenities.filter((item) => item !== name)
            })
        } else {
            setForm({
                ...form,
                amenities: [...form.amenities, name]
            })
        }
    }

const handleSubmit = async (e) => {
    e.preventDefault()

    const {
        title, category, ownerId, configuration, locality, furnishing, rent, deposit, agreementPeriod, availableFrom,
        bedrooms, bathrooms, maxOccupants, areaSqft,
        amenities, imageUrl, description
    } = form

    if (
        title && category && ownerId && configuration && locality && furnishing && rent && deposit && agreementPeriod &&
        availableFrom && bedrooms && bathrooms && maxOccupants && areaSqft && imageUrl && description && amenities.length > 0)  {
            const response = await regProperty(form)
            if (response.status === 201){
                toast.success('Property added successfully!')
                setTimeout(()=>{
                    navigate('/owner/properties')
                }, 2000)
            }
        } else {
            alert('Please fill all fields')
        }
    }

    return (
        <div>
            <h1 className='page-title'>Add property</h1>

            <p className='mt-2 text-primary/80'>
                Enter the rent, agreement period and deposit. Tenants see these
                before they enquire.
            </p>

            <form
                onSubmit={handleSubmit}
                className={`${panelClass} mt-8 space-y-8 p-6 sm:p-8`}
            >
                {/* Basic Details */}
                <div className='space-y-4'>
                    <h2 className='text-base font-bold text-primary'>
                        Basic details
                    </h2>

                    <FormField id='property-title' label='Title'>
                        <input
                            id='property-title'
                            name='title'
                            type='text'
                            onChange={e => setForm({ ...form, title: e.target.value })}
                            value={form.title}
                            placeholder='e.g. 2 BHK in Kakkanad near Infopark'
                            className={inputClass}
                        />
                    </FormField>

                    <div className='grid gap-4 sm:grid-cols-2'>
                        <FormField id='property-category' label='Property type'>
                            <Select
                                id='property-category'
                                ariaLabel='Property type'
                                options={[
                                    { value: '', label: 'Select Property Type' },
                                    { value: 'Apartment', label: 'Apartment' },
                                    { value: 'Villa', label: 'Villa' },
                                    { value: 'Room', label: 'Room' },
                                ]}
                                onChange={e => setForm({ ...form, category: e.target.value })}
                                value={form.category}
                            />
                        </FormField>

                        <FormField id='property-configuration' label='Configuration'>
                            <input
                                id='property-configuration'
                                name='configuration'
                                type='text'
                                placeholder='e.g. 2 BHK, 3 BHK Villa, Single Room'
                                className={inputClass}
                                onChange={e => setForm({ ...form, configuration: e.target.value })}
                                value={form.configuration}
                            />
                        </FormField>

                        <FormField id='property-area' label='Locality'>
                            <Select
                                id='property-area'
                                ariaLabel='Locality'
                                options={[
                                    { value: '', label: 'Select Locality' },
                                    { value: 'Kakkanad', label: 'Kakkanad' },
                                    { value: 'Edappally', label: 'Edappally' },
                                    { value: 'Vyttila', label: 'Vyttila' },
                                    { value: 'Kaloor', label: 'Kaloor' },
                                    { value: 'Aluva', label: 'Aluva' },
                                    { value: 'Fort Kochi', label: 'Fort Kochi' },
                                ]}
                                onChange={e => setForm({ ...form, locality: e.target.value })}
                                value={form.locality}
                            />

                        </FormField>

                        <FormField id='property-furnishing' label='Furnishing'>
                            <Select
                                id='property-furnishing'
                                ariaLabel='Furnishing'
                                options={[
                                    { value: '', label: 'Select Furnishing' },
                                    { value: 'Fully Furnished', label: 'Fully furnished' },
                                    { value: 'Semi Furnished', label: 'Semi furnished' },
                                    { value: 'Unfurnished', label: 'Unfurnished' },
                                ]}
                                onChange={e => setForm({ ...form, furnishing: e.target.value })}
                                value={form.furnishing}
                            />
                        </FormField>
                    </div>
                </div>

                {/* Rent and Terms */}
                <div className='space-y-4'>
                    <h2 className='text-base font-bold text-primary'>
                        Rent and terms
                    </h2>

                    <div className='grid gap-4 sm:grid-cols-2'>
                        <FormField id='property-rent' label='Monthly rent (₹)'>
                            <input
                                id='property-rent'
                                type='number'
                                placeholder='20000'
                                onChange={e => setForm({ ...form, rent: e.target.value })}
                                value={form.rent}
                                className={inputClass}
                            />
                        </FormField>

                        <FormField id='property-deposit' label='Security deposit (₹)'>
                            <input
                                id='property-deposit'
                                type='number'
                                placeholder='40000'
                                onChange={e => setForm({ ...form, deposit: e.target.value })}
                                value={form.deposit}
                                className={inputClass}
                            />
                        </FormField>

                        <FormField id='property-agreement' label='Agreement period'>
                            <Select
                                id='property-agreement'
                                ariaLabel='Agreement period'
                                options={[
                                    { value: '', label: 'Select Agreement Period' },
                                    { value: '6', label: '6 months' },
                                    { value: '12', label: '12 months' },
                                ]}
                                onChange={e => setForm({ ...form, agreementPeriod: e.target.value })}
                                value={form.agreementPeriod}
                            />
                        </FormField>

                        <FormField id='property-available-from' label='Available from'>
                            <input
                                id='property-available-from'
                                type='date'
                                className={inputClass}
                                onChange={e => setForm({ ...form, availableFrom: e.target.value })}
                                value={form.availableFrom}
                            />
                        </FormField>
                    </div>
                </div>

                {/* Rooms and Size */}
                <div className='space-y-4'>
                    <h2 className='text-base font-bold text-primary'>
                        Rooms and size
                    </h2>

                    <div className='grid grid-cols-2 gap-4 lg:grid-cols-4'>
                        <FormField id='property-bedrooms' label='Bedrooms'>
                            <input
                                id='property-bedrooms'
                                type='number'
                                placeholder='2'
                                className={inputClass}
                                onChange={e => setForm({ ...form, bedrooms: e.target.value })}
                                value={form.bedrooms}
                            />
                        </FormField>

                        <FormField id='property-bathrooms' label='Bathrooms'>
                            <input
                                id='property-bathrooms'
                                type='number'
                                placeholder='2'
                                className={inputClass}
                                onChange={e => setForm({ ...form, bathrooms: e.target.value })}
                                value={form.bathrooms}
                            />
                        </FormField>

                        <FormField id='property-occupants' label='Max occupants'>
                            <input
                                id='property-occupants'
                                type='number'
                                placeholder='4'
                                className={inputClass}
                                onChange={e => setForm({ ...form, maxOccupants: e.target.value })}
                                value={form.maxOccupants}
                            />
                        </FormField>

                        <FormField id='property-area-sqft' label='Area (sq.ft)'>
                            <input
                                id='property-area-sqft'
                                type='number'
                                placeholder='1150'
                                className={inputClass}
                                onChange={e => setForm({ ...form, areaSqft: e.target.value })}
                                value={form.areaSqft}
                            />
                        </FormField>
                    </div>
                </div>

                {/* Amenities */}
                <div className='space-y-4'>
                    <h2 className='text-base font-bold text-primary'>
                        Amenities
                    </h2>

                    <div className='flex flex-wrap gap-2'>
                        <button type="button" onClick={() => handleAmenity('WiFi')} className={`min-h-11 rounded-md border px-4 text-sm font-semibold ${form.amenities.includes('WiFi') ? 'bg-primary text-white' : 'bg-white text-primary'
                            }`}> WiFi
                        </button>

                        <button type='button' onClick={() => handleAmenity('Parking')} className={`min-h-11 rounded-md border px-4 text-sm font-semibold ${form.amenities.includes('Parking') ? 'bg-primary text-white' : 'bg-white text-primary'
                            }`}> Parking
                        </button>

                        <button type='button' onClick={() => handleAmenity('Lift')} className={`min-h-11 rounded-md border px-4 text-sm font-semibold ${form.amenities.includes('Lift') ? 'bg-primary text-white' : 'bg-white text-primary'
                            }`}> Lift
                        </button>

                        <button type='button' onClick={() => handleAmenity('Pool')} className={`min-h-11 rounded-md border px-4 text-sm font-semibold ${form.amenities.includes('Pool') ? 'bg-primary text-white' : 'bg-white text-primary'
                            }`}> Pool
                        </button>

                        <button type='button' onClick={() => handleAmenity('Gym')} className={`min-h-11 rounded-md border px-4 text-sm font-semibold ${form.amenities.includes('Gym') ? 'bg-primary text-white' : 'bg-white text-primary'
                            }`}> Gym
                        </button>

                        <button type='button' onClick={() => handleAmenity('Clubhouse')} className={`min-h-11 rounded-md border px-4 text-sm font-semibold ${form.amenities.includes('Clubhouse') ? 'bg-primary text-white' : 'bg-white text-primary'
                            }`}> Clubhouse
                        </button>

                        <button type='button' onClick={() => handleAmenity('Power Backup')} className={`min-h-11 rounded-md border px-4 text-sm font-semibold ${form.amenities.includes('Power Backup') ? 'bg-primary text-white' : 'bg-white text-primary'
                            }`}> Power Backup
                        </button>

                        <button type='button' onClick={() => handleAmenity('Security')} className={`min-h-11 rounded-md border px-4 text-sm font-semibold ${form.amenities.includes('Security') ? 'bg-primary text-white' : 'bg-white text-primary'
                            }`}> Security
                        </button>

                        <button type='button' onClick={() => handleAmenity('Balcony')} className={`min-h-11 rounded-md border px-4 text-sm font-semibold ${form.amenities.includes('Balcony') ? 'bg-primary text-white' : 'bg-white text-primary'
                            }`}> Balcony
                        </button>

                        <button type='button' onClick={() => handleAmenity('Garden')} className={`min-h-11 rounded-md border px-4 text-sm font-semibold ${form.amenities.includes('Garden') ? 'bg-primary text-white' : 'bg-white text-primary'
                            }`}> Garden
                        </button>

                        <button type='button' onClick={() => handleAmenity('Modular Kitchen')} className={`min-h-11 rounded-md border px-4 text-sm font-semibold ${form.amenities.includes('Modular Kitchen') ? 'bg-primary text-white' : 'bg-white text-primary'
                            }`}>
                            Modular Kitchen
                        </button>

                    </div>
                </div>

                {/* Photos and Description */}
                <div className='space-y-4'>
                    <h2 className='text-base font-bold text-primary'>
                        Photos and description
                    </h2>

                    <FormField id='property-image-url' label='Photo URL'>
                        <input
                            id='property-image-url'
                            type='url'
                            placeholder='https://example.com/home.jpg'
                            className={inputClass}
                            onChange={e => setForm({ ...form, imageUrl: e.target.value })}
                            value={form.imageUrl}
                        />
                    </FormField>

                    <FormField id='property-description' label='Description'>
                        <textarea
                            id='property-description'
                            rows='4'
                            placeholder='Sunny apartment near the metro, modular kitchen and lift.'
                            className={`${inputClass} resize-none`}
                            onChange={e => setForm({ ...form, description: e.target.value })}
                            value={form.description}
                        />
                    </FormField>
                </div>

                {/* Action Buttons */}
                <div className='flex flex-wrap gap-3'>
                    <Button type='submit' className='flex items-center gap-2'>
                        Add property
                    </Button>

                    <Button variant='outline' href='/owner/properties'>
                        Cancel
                    </Button>
                </div>
            </form>
        </div>
    )
}

export default AddProperty
