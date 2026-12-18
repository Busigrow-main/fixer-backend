# Graph Report - fixer-backend  (2026-12-18)

## Corpus Check
- 353 files · ~212,573 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 13 file(s) not represented in the graph (top: (none) 6, .example 3, .conf 1)

## Summary
- 3506 nodes · 9584 edges · 165 communities (96 shown, 69 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 491 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6fae7a94`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- AdminController
- AuthController
- bookings.service.ts
- technician-platform.module.ts
- ops.module.ts
- spare-parts.service.ts
- ShopPartHelpController
- package.json
- CartService
- Booking
- TechniciansService
- appliance.dto.ts
- BookingsService
- FeedbackService
- technician-schedule.ts
- technician-auth.service.ts
- leads.service.ts
- ops-queue.service.ts
- technician-engine.ts
- TechnicianPartRequestsService
- TechnicianPlatformAdminController
- class-validator
- @nestjs/swagger
- admin.controller.ts
- performance-summary.service.spec.ts
- CustomerAppliancesService
- CurrentTechnician
- dependencies
- RecordSettlementPaymentDto
- elasticsearch
- TechnicianOnboardingService
- ServicesService
- PartOrdersService
- CreateCheckoutDto
- JobCompletionService
- booking.schema.ts
- GstService
- TechnicianAuthService
- UsersService
- build-shop-api-docx.py
- scripts
- technician-jobs.controller.ts
- @nestjs/mongoose
- elasticsearch
- compilerOptions
- AuthService
- SearchService
- upload-to-cloudinary.ts
- seed-appliances.ts
- fixxer-release.sh
- verify-images.ts
- CartController
- ShopProductType
- SparePartsService
- technician-onboarding.controller.ts
- AppliancesService
- PerformanceSummaryController
- SettlementsController
- scripts/seed-appliances.js
- seed-5000-parts.js
- bookings.service.ts
- CreatePartOrderDto
- part-orders.service.ts
- JobSheetService
- steps
- TechniciansService
- shop.module.ts
- scrape-product-images.ts
- WishlistController
- cart.service.ts
- NotificationsController
- shop.spec.ts
- dotenv
- seed-spare-parts-v2.js
- gst.service.ts
- TechnicianAdminService
- .update
- seed-spare-parts.js
- bill-email.service.ts
- paths.ts
- settlement.ts
- shop-part-help.service.spec.ts
- app.controller.ts
- TechnicianEngineService
- seed.js
- ref_mongodb
- TechnicianDashboardController
- PartOrdersController
- auth.controller.ts
- seed-performance-test-data.ts
- AdminService
- settlements.service.ts
- AddCartItemDto
- VisitsController
- TechnicianSparePartsController
- SettlementsService
- job-sheet-defaults.ts
- @nestjs/schedule
- InstallationService
- UpdateOrderBillDto
- OffersService
- jest
- JobCompletionService
- service-performance-summary.schema.ts
- shop-part-help.service.ts
- fix-spare-part-unit-prices.js
- FeedbackService
- eslint.config.mjs
- SettlementStatus
- otp-session.schema.ts
- FeedbackFollowUpQueryDto
- TokenService
- EmailOtpService
- nest-cli.json
- seed-services.js
- seed-appliances.js
- BookingsController
- seed-admin.js
- create-booking.dto.ts
- fixxer-autodeploy.sh
- overrides
- backup-mongo.sh
- deploy.sh
- install-autodeploy.sh
- seed-fresh.sh
- setup-ec2.sh
- booking-change-history.ts
- quality-checks.sh
- TechniciansService
- seed-settlement-test-data.ts
- main.ts
- TechnicianVerificationService
- SubmitFeedbackDto
- wishlist.dto.ts
- cart.schema.ts
- UpdateFeedbackFollowUpDto
- seed-allowed-pincodes.ts

## God Nodes (most connected - your core abstractions)
1. `@nestjs/common` - 155 edges
2. `@nestjs/mongoose` - 136 edges
3. `mongoose` - 135 edges
4. `BookingsService` - 88 edges
5. `CurrentTechnician` - 62 edges
6. `AdminController` - 57 edges
7. `BookingDocument` - 56 edges
8. `Booking` - 54 edges
9. `TechniciansService` - 53 edges
10. `SparePartsService` - 51 edges

## Surprising Connections (you probably didn't know these)
- `computeInvoiceTotals()` --calls--> `breakdownInvoice()`  [EXTRACTED]
  src/part-orders/part-orders.service.ts → src/gst/gst.engine.ts
- `AdminController` --references--> `Roles()`  [EXTRACTED]
  src/admin/admin.controller.ts → src/auth/decorators/roles.decorator.ts
- `toSlot()` --calls--> `assertValidSlot()`  [EXTRACTED]
  src/admin/admin.controller.ts → src/technician-engine/technician-schedule.ts
- `makeService()` --calls--> `AdminService`  [EXTRACTED]
  src/admin/admin.service.spec.ts → src/admin/admin.service.ts
- `sealCode()` --calls--> `issueFixxerCode()`  [EXTRACTED]
  src/bookings/bookings.state-machine.spec.ts → src/bookings/fixxer-code.ts

## Import Cycles
- None detected.

## Communities (165 total, 69 thin omitted)

### Community 0 - "AdminController"
Cohesion: 0.06
Nodes (6): AdminController, csv, excelCellValue(), parseServiceDay(), toSlot(), CustomerServiceHistoryService

### Community 3 - "bookings.service.ts"
Cohesion: 0.09
Nodes (21): mongodb-memory-server, @nestjs/testing, BookingDocument, Service, ServiceDocument, ServiceSchema, SubCategory, SubCategorySchema (+13 more)

### Community 4 - "technician-platform.module.ts"
Cohesion: 0.05
Nodes (27): SparePartsModule, OnboardingAnalyticsService, JOINING_FEE_AMOUNT, ONBOARDING_CALL_COST, PAYMENT_GATEWAY, DispatchModule, AllowedPincode, AllowedPincodeDocument (+19 more)

### Community 5 - "ops.module.ts"
Cohesion: 0.06
Nodes (5): UpdateOpsPendingWorkDto, OpsController, formatAge(), OpsSettingsService, OpsThresholds

### Community 6 - "spare-parts.service.ts"
Cohesion: 0.10
Nodes (22): BRANDS, buildAppliances(), buildParts(), CATEGORIES, seed(), TYPES, VERIFIED_GST_BY_CATEGORY, ApplianceType (+14 more)

### Community 7 - "ShopPartHelpController"
Cohesion: 0.05
Nodes (5): CreateShopPartHelpDto, ShopPartHelpContactDto, QuoteShopPartHelpDto, ShopPartHelpController, ShopPartHelpService

### Community 8 - "package.json"
Cohesion: 0.05
Nodes (57): author, description, devDependencies, eslint@^9.18.0, eslint-config-prettier@^10.0.1, @eslint/eslintrc@^3.2.0, jest@^30.0.0, mongodb-memory-server@^11.2.0 (+49 more)

### Community 9 - "CartService"
Cohesion: 0.22
Nodes (3): cartLineId(), CartService, ShopCartDocument

### Community 10 - "Booking"
Cohesion: 0.06
Nodes (30): mongoose, SparePartSchema, resolveTechnicianId(), technicianIdQuery(), ONBOARDING_EVENTS, SELF_PART_PLATFORM_FEE, JOB_PAYOUT_TYPES, JobSheetSaveBody (+22 more)

### Community 12 - "appliance.dto.ts"
Cohesion: 0.09
Nodes (18): AppliancesController, ApplianceResponseDto, CatalogApplianceQueryDto, CreateApplianceDto, DESCRIPTION_SECTION_TYPES, DescriptionFeatureDto, DescriptionSectionDto, DescriptionSectionTypeDto (+10 more)

### Community 13 - "BookingsService"
Cohesion: 0.09
Nodes (10): BookingAuditContext, BookingChangeEventInput, BookingsService, assertAssignmentAccepted(), assertNotInPast(), describeSlotClash(), isFixxerStaff(), SlotCheck (+2 more)

### Community 15 - "technician-schedule.ts"
Cohesion: 0.08
Nodes (33): BookingSlotShiftScheduler, TERMINAL_BOOKING_STATUSES, assertValidSlot(), cascade(), formatServiceTime(), freeSlots(), holdingWindowsSorted(), holdsSlot() (+25 more)

### Community 16 - "technician-auth.service.ts"
Cohesion: 0.11
Nodes (11): bcrypt, EmailOtpSession, EmailOtpSessionDocument, EmailOtpSessionSchema, AuthTokens, OtpSession, OtpSessionDocument, OtpSessionSchema (+3 more)

### Community 17 - "leads.service.ts"
Cohesion: 0.06
Nodes (16): CreateLeadDto, LeadsController, LeadsModule, LeadsService, Lead, LeadDocument, LeadSchema, LeadStatus (+8 more)

### Community 18 - "ops-queue.service.ts"
Cohesion: 0.13
Nodes (11): OpsQueueScheduler, NEXT_ACTION, OpsOverdueRow, OpsPendingReason, OpsQueueService, REASON_PRIORITY, DEFAULT_OPS_THRESHOLDS, OPS_SETTINGS_KEY (+3 more)

### Community 19 - "technician-engine.ts"
Cohesion: 0.12
Nodes (32): assertAssignableTechnician(), assertAvailabilityStatus(), assertBookingAssignable(), assertBookingStatusTransition(), assertCanAcceptAssignment(), assertCanClaimJob(), assertCanEditJobSheet(), assertCanMarkArrival() (+24 more)

### Community 20 - "TechnicianPartRequestsService"
Cohesion: 0.06
Nodes (10): TechnicianPartRequestsController, CreateTechnicianPartRequestDto, TechnicianPartRequestListQueryDto, TechnicianPartRequestOperationDto, TechnicianPartRequestReasonDto, TechnicianPartRequestReturnDto, AdminPartRequestsController, TECHNICIAN_PART_REQUEST_STATUSES (+2 more)

### Community 22 - "class-validator"
Cohesion: 0.15
Nodes (5): class-transformer@^0.5.1, class-transformer, class-validator, FEEDBACK_FOLLOW_UP_STATUSES, UpdateOpsSettingsDto

### Community 23 - "@nestjs/swagger"
Cohesion: 0.24
Nodes (10): @nestjs/common, @nestjs/core, @nestjs/passport, @nestjs/swagger, Roles(), ROLES_KEY, RolesGuard, JWT_AUTH (+2 more)

### Community 24 - "admin.controller.ts"
Cohesion: 0.12
Nodes (26): ActiveBodyDto, ArrivalDto, AssignTechnicianDto, AvailabilityDto, BookingIdDto, BookingSlotDto, BookingStatusDto, FixxerCodeDto (+18 more)

### Community 25 - "performance-summary.service.spec.ts"
Cohesion: 0.11
Nodes (20): Feedback, FeedbackDocument, FeedbackSchema, PerformanceSummaryModule, ServicePerformanceSummaryDocument, ServicePerformanceSummarySchema, Earning, EarningDocument (+12 more)

### Community 26 - "CustomerAppliancesService"
Cohesion: 0.12
Nodes (3): AdminApplianceMappingsController, CustomerAppliancesController, CustomerAppliancesService

### Community 28 - "dependencies"
Cohesion: 0.06
Nodes (36): dependencies, axios@^1.16.1, @azure/communication-email@^1.1.0, bcrypt@^6.0.0, class-validator@^0.15.1, cloudinary@^2.10.0, csv-parser@^3.2.0, @elastic/elasticsearch@^9.3.4 (+28 more)

### Community 29 - "RecordSettlementPaymentDto"
Cohesion: 0.15
Nodes (10): SettlementReconciliationStatus, DISPUTED, MATCHED, PENDING, AddSettlementAdjustmentDto, MarkSettlementPayableDto, PrepareSettlementsDto, ReconcileSettlementDto (+2 more)

### Community 30 - "elasticsearch"
Cohesion: 0.07
Nodes (32): container_name, environment, healthcheck, image, logging, ports, profiles, restart (+24 more)

### Community 31 - "TechnicianOnboardingService"
Cohesion: 0.10
Nodes (3): OnboardingProgressHelper, TechnicianOnboardingController, TechnicianOnboardingService

### Community 32 - "ServicesService"
Cohesion: 0.10
Nodes (4): CreateServiceDto, ServiceSubCategoryDto, ServicesController, ServicesService

### Community 33 - "PartOrdersService"
Cohesion: 0.09
Nodes (14): allocateGrossDiscount(), FIXXER_SUPPLIER_STATE, GstCaller, inclusiveInvoiceBreakdown(), InclusiveInvoiceLineInput, INDIAN_STATES, InvoiceClassificationType, InvoiceSupplyType (+6 more)

### Community 34 - "CreateCheckoutDto"
Cohesion: 0.08
Nodes (4): CheckoutController, CheckoutQuoteDto, CreateCheckoutDto, InstallationOptionsQueryDto

### Community 36 - "booking.schema.ts"
Cohesion: 0.11
Nodes (25): AdditionalCharge, AdditionalChargeSchema, AddressData, AddressDataSchema, BOOKING_CHANGE_ACTOR_ROLES, BookingChangeHistoryEntry, BookingChangeHistoryEntrySchema, GpsLocation (+17 more)

### Community 37 - "GstService"
Cohesion: 0.11
Nodes (5): GstController, GstBreakdownDto, GstExtractDto, GstLineDto, GstService

### Community 39 - "UsersService"
Cohesion: 0.17
Nodes (4): @nestjs/jwt, UserDocument, isDuplicateKey(), UsersService

### Community 40 - "build-shop-api-docx.py"
Cohesion: 0.16
Nodes (18): add_bottom_border(), add_code_block(), add_footer(), add_html_table(), add_method_heading(), add_rich_paragraph(), walk(), configure_styles() (+10 more)

### Community 41 - "scripts"
Cohesion: 0.06
Nodes (31): scripts, ac:merge, ac:pipeline, ac:scrape, ac:seed, ac:upload, ac:verify, build (+23 more)

### Community 42 - "technician-jobs.controller.ts"
Cohesion: 0.28
Nodes (5): PaymentMethodDto, CurrentUser, RequireActiveTechnician(), REQUIRE_ACTIVE_KEY, TechnicianGuard

### Community 43 - "@nestjs/mongoose"
Cohesion: 0.09
Nodes (27): @nestjs/mongoose, AdminModule, AppModule, AuthModule, BookingsModule, Booking, BookingSchema, CustomerAppliancesModule (+19 more)

### Community 44 - "elasticsearch"
Cohesion: 0.09
Nodes (25): container_name, driver, environment, healthcheck, image, ports, volumes, interval (+17 more)

### Community 45 - "compilerOptions"
Cohesion: 0.08
Nodes (24): exclude, extends, compilerOptions, allowSyntheticDefaultImports, baseUrl, declaration, emitDecoratorMetadata, esModuleInterop (+16 more)

### Community 47 - "SearchService"
Cohesion: 0.11
Nodes (6): @nestjs/elasticsearch@^11.1.0, @nestjs/elasticsearch, SearchModule, PARTS_INDEX, SearchService, literalSearchRegex()

### Community 48 - "upload-to-cloudinary.ts"
Cohesion: 0.14
Nodes (18): SEED_JSON, buildSkuIndex(), loadSeedProducts(), AcStockType, AcStockUploadFile, AcStockUploadItem, CloudinaryManifest, CloudinarySkuManifest (+10 more)

### Community 49 - "seed-appliances.ts"
Cohesion: 0.15
Nodes (22): applyPricing(), buildDescriptionSections(), buildTechnicalDescription(), coolingBtu(), DATA_JSON, DescriptionSection, DescriptionSectionType, loadProducts() (+14 more)

### Community 50 - "fixxer-release.sh"
Cohesion: 0.22
Nodes (21): build_release(), current_release(), data_services(), deploy_app(), die(), HEALTH, health_check(), list_app() (+13 more)

### Community 51 - "verify-images.ts"
Cohesion: 0.14
Nodes (18): fileSha256(), ImageDimensions, ImageValidationOptions, ImageValidationResult, readDimensionsFromBuffer(), readImageDimensions(), validateImageFile(), DEFAULT_MIN_GALLERY_BYTES (+10 more)

### Community 53 - "ShopProductType"
Cohesion: 0.20
Nodes (7): ShopWishlist, ShopWishlistDocument, ShopWishlistItem, ShopWishlistItemSchema, ShopWishlistSchema, ShopProductType, WishlistService

### Community 54 - "SparePartsService"
Cohesion: 0.07
Nodes (5): CreateSparePartDto, SparePart, SparePartDocument, SparePartsController, SparePartsService

### Community 55 - "technician-onboarding.controller.ts"
Cohesion: 0.15
Nodes (8): paymentWebhookSecret(), webhookSecretMatches(), JobCompletionBodyDto, MapSerialDto, OnboardingCallDto, OnboardingEventDto, ReturnInventoryPartDto, UploadVerificationDocumentDto

### Community 56 - "AppliancesService"
Cohesion: 0.11
Nodes (8): APPLIANCE_CATEGORIES, APPLIANCE_TYPE_ALIASES, ApplianceCategory, assertApplianceCategory(), resolveApplianceCategory(), AppliancesModule, AppliancesService, ShopService

### Community 57 - "PerformanceSummaryController"
Cohesion: 0.08
Nodes (10): PerformanceSummaryController, PerformanceSummaryQueryDto, ACTIVE_BOOKING_STATUSES, businessDateFromInstant(), DateWindow, isDuplicateKeyError(), parseBusinessDate(), PerformanceSummaryService (+2 more)

### Community 59 - "scripts/seed-appliances.js"
Cohesion: 0.20
Nodes (15): buildDescription(), envPath, fs, buildHighlights(), buildProduct(), calcPrice(), main(), parseTon() (+7 more)

### Community 60 - "seed-5000-parts.js"
Cohesion: 0.14
Nodes (19): APPLIANCE_TYPES, BRANDS, COMMON_PART_CATEGORIES, generateDescription(), generateName(), generatePartNumber(), generatePrice(), generateSKU() (+11 more)

### Community 61 - "bookings.service.ts"
Cohesion: 0.08
Nodes (32): AssignSlotInput, formatSequentialInvoiceNumber(), INVOICE_TEMPLATE_VERSION, invoiceFyCode(), SLOT_END_MINUTES, sealCode(), AWAITING_ASSIGNMENT, buildCustomerPricingSummary() (+24 more)

### Community 62 - "CreatePartOrderDto"
Cohesion: 0.11
Nodes (10): plainText(), sanitizeContact(), GstSupplyType, ApplianceOrderItemDto, ContactDataDto, CreatePartOrderDto, OrderItemDto, computeInvoiceTotals() (+2 more)

### Community 63 - "part-orders.service.ts"
Cohesion: 0.06
Nodes (34): Appliance, ApplianceDocument, ApplianceSchema, DESCRIPTION_SECTION_TYPES, DescriptionFeature, DescriptionSection, DescriptionSectionType, DimensionSpec (+26 more)

### Community 64 - "JobSheetService"
Cohesion: 0.14
Nodes (4): getServiceNow(), findStateInAddressText(), JobSheetService, collectPartsFromVisits()

### Community 65 - "steps"
Cohesion: 0.09
Nodes (22): name, runs-on, steps, timeout-minutes, concurrency, cancel-in-progress, group, jobs (+14 more)

### Community 67 - "shop.module.ts"
Cohesion: 0.08
Nodes (8): InstallationController, SHOP_SETTINGS_KEY, ShopSettings, ShopSettingsDocument, ShopSettingsSchema, ShopController, ShopMaintenanceGuard, ShopSettingsService

### Community 68 - "scrape-product-images.ts"
Cohesion: 0.17
Nodes (21): downloadImage(), extFromUrl(), IMAGE_EXT, isImageFile(), listImageFiles(), normalizeImageUrl(), sleep(), filterAndRankImageUrls() (+13 more)

### Community 70 - "cart.service.ts"
Cohesion: 0.23
Nodes (14): InstallationOption, applianceToShopCard(), applyDiscount(), DELIVERY_CHARGE_RUPEES, discountPercent(), formatBrand(), INSTALLATION_CHARGES, money() (+6 more)

### Community 72 - "shop.spec.ts"
Cohesion: 0.12
Nodes (6): CreateServiceablePincodeDto, UpdateServiceablePincodeDto, ServiceablePincode, ServiceablePincodeDocument, ServiceablePincodeSchema, ServiceablePincodesService

### Community 73 - "dotenv"
Cohesion: 0.13
Nodes (9): dotenv@^17.4.2, serviceablePincodes, dotenv, main(), MappingEntry, parseArgs(), PlanRow, validateEntry() (+1 more)

### Community 74 - "seed-spare-parts-v2.js"
Cohesion: 0.12
Nodes (17): ApplianceType, applianceTypes, ApplianceTypeSchema, Brand, brands, BrandSchema, CategoryTree, CategoryTreeSchema (+9 more)

### Community 75 - "gst.service.ts"
Cohesion: 0.28
Nodes (15): applyExclusiveTax(), breakdownInvoice(), breakdownLine(), extractInclusiveTax(), roundMoney(), splitTaxComponents(), FIXXER_AC_SERVICE_SAC, FIXXER_SERVICE_GST_PERCENT (+7 more)

### Community 78 - "seed-spare-parts.js"
Cohesion: 0.12
Nodes (15): ApplianceType, applianceTypes, ApplianceTypeSchema, Brand, BrandSchema, brandsData, CategoryTree, CategoryTreeSchema (+7 more)

### Community 79 - "bill-email.service.ts"
Cohesion: 0.05
Nodes (36): RFC-2047, AzureEmailService, buildMimeMessage(), EmailAttachment, EmailMessage, EmailService, encodeAddress(), encodeHeader() (+28 more)

### Community 80 - "paths.ts"
Cohesion: 0.14
Nodes (32): getArg(), getArgNumber(), parseArgs(), ENV_PATH, IMAGES_ROOT, MANIFEST_JSON, PIPELINE_ROOT, skuImageDir() (+24 more)

### Community 81 - "settlement.ts"
Cohesion: 0.06
Nodes (24): adapt(), rootParentId(), usagesForBooking(), idStr(), isOidHex(), isPaidBooking(), isWarrantyClaim(), originalCoveredAt() (+16 more)

### Community 82 - "shop-part-help.service.spec.ts"
Cohesion: 0.19
Nodes (6): PartOrdersModule, ShopPartHelpRequest, ShopPartHelpRequestDocument, ShopPartHelpRequestSchema, ShopPartHelpModule, USER_PUBLIC_POPULATE

### Community 84 - "TechnicianEngineService"
Cohesion: 0.07
Nodes (10): TechnicianEngineService, toHttp(), categoriesForServiceSlug(), SERVICE_SLUG_TO_CATEGORIES, technicianOffersCategories(), buildJobsService(), buildProfile(), buildService() (+2 more)

### Community 85 - "seed.js"
Cohesion: 0.17
Nodes (14): exceljs@^4.4.0, exceljs, cleanAndTransformRow(), COLUMN_MAP, defaultFilePath, excelCellValue(), ExcelJS, fs (+6 more)

### Community 86 - "ref_mongodb"
Cohesion: 0.12
Nodes (11): client, main(), { MongoClient }, windowForBusinessDate(), client, main(), { MongoClient }, windowForBusinessDate() (+3 more)

### Community 89 - "auth.controller.ts"
Cohesion: 0.28
Nodes (8): AuthTokenResponseDto, GoogleLoginDto, LoginDto, QuickLoginDto, RegisterDto, SendEmailOtpDto, VerifyEmailOtpDto, QuickLoginRateLimitGuard

### Community 90 - "seed-performance-test-data.ts"
Cohesion: 0.14
Nodes (17): BookingDoc, EarningDoc, EXPECTED_REPORT, ExpectedMetrics, FeedbackDoc, generateDayData(), main(), randEl() (+9 more)

### Community 92 - "settlements.service.ts"
Cohesion: 0.15
Nodes (15): SettlementItemClaimStatus, CLAIMED, FINALIZED, RELEASED, SettlementPaymentStatus, FAILED, NOT_INITIATED, PENDING (+7 more)

### Community 93 - "AddCartItemDto"
Cohesion: 0.27
Nodes (3): AddCartItemDto, ApplyCouponDto, UpdateCartItemDto

### Community 97 - "job-sheet-defaults.ts"
Cohesion: 0.27
Nodes (9): addMonths(), blank(), buildJobSheetDefaults(), formatDate(), isGeneratedWarrantyDesc(), JobSheetPart, partLabel(), partsFromVisits() (+1 more)

### Community 98 - "@nestjs/schedule"
Cohesion: 0.19
Nodes (4): @nestjs/schedule@^6.1.3, @nestjs/schedule, PerformanceSummaryScheduler, SettlementScheduler

### Community 100 - "UpdateOrderBillDto"
Cohesion: 0.24
Nodes (3): BillLineItemDto, InvoiceSoldByDto, UpdateOrderBillDto

### Community 101 - "OffersService"
Cohesion: 0.06
Nodes (13): AdminOffersController, OffersController, OffersModule, OfferInput, OffersService, Offer, OFFER_AUDIENCES, OFFER_THEMES (+5 more)

### Community 102 - "jest"
Cohesion: 0.22
Nodes (9): jest, collectCoverageFrom, coverageDirectory, moduleFileExtensions, rootDir, testEnvironment, testRegex, transform (+1 more)

### Community 103 - "JobCompletionService"
Cohesion: 0.12
Nodes (3): JobCompletionService, presentCompletionBooking(), Warranty

### Community 104 - "service-performance-summary.schema.ts"
Cohesion: 0.21
Nodes (11): PerformanceSummaryGenerationStatus, COMPLETED, FAILED, PREPARING, ServicePerformanceBreakdown, ServicePerformanceBreakdownSchema, ServicePerformanceMetricBreakdown, ServicePerformanceMetricBreakdownSchema (+3 more)

### Community 106 - "fix-spare-part-unit-prices.js"
Cohesion: 0.27
Nodes (8): BRAND_LABEL, brandLabel(), CATEGORY_PART_NAMES, mongoose, pick(), run(), UNIT_PRICE_RUPEES, unitPaise()

### Community 108 - "eslint.config.mjs"
Cohesion: 0.22
Nodes (8): @eslint/js@^9.18.0, eslint-plugin-prettier@^5.2.2, globals@^17.0.0, typescript-eslint@^8.20.0, @eslint/js, eslint-plugin-prettier, globals, typescript-eslint

### Community 109 - "SettlementStatus"
Cohesion: 0.20
Nodes (10): SettlementStatus, APPROVED, CANCELLED, PAID, PAYABLE, PREPARATION_FAILED, PREPARED, PREPARING (+2 more)

### Community 115 - "nest-cli.json"
Cohesion: 0.29
Nodes (6): collection, compilerOptions, deleteOutDir, plugins, $schema, sourceRoot

### Community 117 - "seed-services.js"
Cohesion: 0.29
Nodes (5): mongoose, Service, SERVICES_DATA, ServiceSchema, SubCategorySchema

### Community 118 - "seed-appliances.js"
Cohesion: 0.33
Nodes (4): Appliance, applianceSchema, godrejACs, mongoose

### Community 122 - "seed-admin.js"
Cohesion: 0.40
Nodes (3): bcrypt, mongoose, UserSchema

### Community 124 - "create-booking.dto.ts"
Cohesion: 0.47
Nodes (3): BookingAddressDto, BookingProductDetailsDto, CreateBookingDto

### Community 127 - "overrides"
Cohesion: 0.50
Nodes (4): overrides, mongodb, multer, proxy-addr

### Community 135 - "booking-change-history.ts"
Cohesion: 0.27
Nodes (7): BOOKING_AUDIT_FIELDS, BookingAuditActorRole, BookingAuditField, buildChangeEvent(), normalizeAuditValue(), omitTechnicianForbiddenBookingFields(), TECHNICIAN_OMIT_BOOKING_FIELDS

### Community 139 - "quality-checks.sh"
Cohesion: 0.53
Nodes (8): changed(), check_commits(), check_format(), check_secrets(), check_tests_hint(), fail(), quality-checks.sh script, warn()

### Community 143 - "seed-settlement-test-data.ts"
Cohesion: 0.31
Nodes (9): EarningDoc, main(), parseBusinessDate(), randEl(), randInt(), runCleanup(), runSeed(), TechDoc (+1 more)

### Community 144 - "main.ts"
Cohesion: 0.26
Nodes (7): passport-jwt@^4.0.1, passport-jwt, JwtStrategy, assertFixxerCodeConfigured(), jwtSecret(), setupSwagger(), bootstrap()

### Community 160 - "wishlist.dto.ts"
Cohesion: 0.27
Nodes (4): AddWishlistItemDto, SoftWishlistSnapshotDto, WishlistItemIdParams, WishlistItemRefDto

### Community 161 - "cart.schema.ts"
Cohesion: 0.33
Nodes (6): ShopCart, ShopCartCoupon, ShopCartCouponSchema, ShopCartItem, ShopCartItemSchema, ShopCartSchema

## Knowledge Gaps
- **34 isolated node(s):** `PREPARING`, `PREPARED`, `PREPARATION_FAILED`, `APPROVED`, `PAYABLE` (+29 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1050 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **69 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `mongoose` connect `Booking` to `bookings.service.ts`, `technician-platform.module.ts`, `spare-parts.service.ts`, `booking-change-history.ts`, `package.json`, `technician-schedule.ts`, `technician-auth.service.ts`, `leads.service.ts`, `ops-queue.service.ts`, `performance-summary.service.spec.ts`, `dependencies`, `cart.schema.ts`, `booking.schema.ts`, `seed-allowed-pincodes.ts`, `UsersService`, `@nestjs/mongoose`, `seed-appliances.ts`, `ShopProductType`, `AppliancesService`, `PerformanceSummaryController`, `seed-5000-parts.js`, `bookings.service.ts`, `CreatePartOrderDto`, `part-orders.service.ts`, `TechniciansService`, `shop.module.ts`, `cart.service.ts`, `shop.spec.ts`, `dotenv`, `seed-spare-parts-v2.js`, `seed-spare-parts.js`, `bill-email.service.ts`, `settlement.ts`, `shop-part-help.service.spec.ts`, `TechnicianEngineService`, `seed.js`, `settlements.service.ts`, `OffersService`, `service-performance-summary.schema.ts`, `fix-spare-part-unit-prices.js`, `seed-services.js`, `seed-appliances.js`, `seed-admin.js`?**
  _High betweenness centrality (0.140) - this node is a cross-community bridge._
- **What connects `PREPARING`, `PREPARED`, `PREPARATION_FAILED` to the rest of the system?**
  _34 weakly-connected nodes found - possible missing edges._
- **Should `AdminController` be split into smaller, more focused modules?**
  _Cohesion score 0.06498599439775911 - nodes in this community are weakly interconnected._
- **Why does `@nestjs/common` connect `@nestjs/swagger` to `bookings.service.ts`, `technician-platform.module.ts`, `spare-parts.service.ts`, `package.json`, `Booking`, `technician-schedule.ts`, `technician-auth.service.ts`, `main.ts`, `leads.service.ts`, `ops-queue.service.ts`, `technician-engine.ts`, `admin.controller.ts`, `performance-summary.service.spec.ts`, `dependencies`, `GstService`, `UsersService`, `technician-jobs.controller.ts`, `@nestjs/mongoose`, `SearchService`, `ShopProductType`, `technician-onboarding.controller.ts`, `AppliancesService`, `PerformanceSummaryController`, `bookings.service.ts`, `CreatePartOrderDto`, `part-orders.service.ts`, `shop.module.ts`, `cart.service.ts`, `shop.spec.ts`, `gst.service.ts`, `bill-email.service.ts`, `shop-part-help.service.spec.ts`, `app.controller.ts`, `TechnicianEngineService`, `auth.controller.ts`, `AdminService`, `settlements.service.ts`, `AddCartItemDto`, `@nestjs/schedule`, `OffersService`?**
  _High betweenness centrality (0.138) - this node is a cross-community bridge._
- **Should `bookings.service.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08893360160965795 - nodes in this community are weakly interconnected._
- **Why does `@nestjs/mongoose` connect `@nestjs/mongoose` to `bookings.service.ts`, `technician-platform.module.ts`, `spare-parts.service.ts`, `package.json`, `Booking`, `technician-schedule.ts`, `technician-auth.service.ts`, `leads.service.ts`, `ops-queue.service.ts`, `performance-summary.service.spec.ts`, `dependencies`, `cart.schema.ts`, `booking.schema.ts`, `UsersService`, `ShopProductType`, `AppliancesService`, `PerformanceSummaryController`, `bookings.service.ts`, `CreatePartOrderDto`, `part-orders.service.ts`, `shop.module.ts`, `cart.service.ts`, `shop.spec.ts`, `bill-email.service.ts`, `shop-part-help.service.spec.ts`, `settlements.service.ts`, `OffersService`, `service-performance-summary.schema.ts`?**
  _High betweenness centrality (0.073) - this node is a cross-community bridge._
- **Should `technician-platform.module.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05336951605608322 - nodes in this community are weakly interconnected._