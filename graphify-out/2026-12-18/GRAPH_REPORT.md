# Graph Report - fixer-backend  (2026-12-18)

## Corpus Check
- 371 files · ~218,847 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 13 file(s) not represented in the graph (top: (none) 6, .example 3, .conf 1)

## Summary
- 3638 nodes · 9985 edges · 216 communities (106 shown, 110 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 505 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e44151a3`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- AdminController
- AuthController
- bookings.service.ts
- TechnicianDocument
- OpsController
- spare-parts.service.ts
- ShopPartHelpController
- package.json
- AppliancesController
- booking.schema.ts
- TechniciansService
- appliance.dto.ts
- BookingsService
- FeedbackController
- technician-schedule.ts
- UsersService
- leads.service.ts
- SettlementsController
- technician-engine.ts
- TechnicianPartRequestsService
- TechnicianPlatformAdminController
- class-validator
- @nestjs/swagger
- admin.controller.ts
- mongoose
- CustomerAppliancesService
- CurrentTechnician
- dependencies
- appliance.schema.ts
- elasticsearch
- TechnicianOnboardingController
- email.service.ts
- PartOrdersService
- CreateCheckoutDto
- JobCompletionService
- booking.schema.ts
- GstBreakdownDto
- TechnicianAuthService
- erp-scope.spec.ts
- build-shop-api-docx.py
- scripts
- app.module.ts
- elasticsearch
- compilerOptions
- AuthService
- checkout.service.ts
- upload-to-cloudinary.ts
- seed-appliances.ts
- fixxer-release.sh
- verify-images.ts
- CartController
- checkout.service.ts
- SparePartsService
- technician-jobs.controller.ts
- cart.schema.ts
- PerformanceSummaryController
- JobCompletionService
- scripts/seed-appliances.js
- seed-5000-parts.js
- customer-booking.helpers.ts
- create-part-order.dto.ts
- JobSheetService
- steps
- settlements.service.ts
- shop.module.ts
- scrape-product-images.ts
- WishlistController
- booking.schema.ts
- NotificationsController
- ServiceablePincode
- dotenv
- seed-spare-parts-v2.js
- gst.service.ts
- money.service.ts
- .update
- seed-spare-parts.js
- bill-email.service.ts
- paths.ts
- settlement.ts
- PartOrdersController
- app.controller.ts
- TechnicianEngineService
- seed.js
- ref_mongodb
- TechnicianDashboardController
- CartService
- auth.controller.ts
- seed-performance-test-data.ts
- admin.service.ts
- ServicesService
- AddCartItemDto
- VisitsController
- TechnicianSparePartsController
- case-promise.dto.ts
- job-sheet-defaults.ts
- fixxer-code.ts
- technicians.service.ts
- UpdateOrderBillDto
- OffersService
- jest
- booking-change-history.ts
- AppliancesService
- .update
- fix-spare-part-unit-prices.js
- .assignTechnician
- eslint.config.mjs
- main.ts
- CheckoutController
- part-order.schema.ts
- RecordSettlementPaymentDto
- EmailService
- nest-cli.json
- seed-services.js
- seed-appliances.js
- EmailPreviewController
- TechnicianScheduleService
- seed-admin.js
- InstallationController
- fixxer-autodeploy.sh
- assertValidCalendarDate
- backup-mongo.sh
- deploy.sh
- install-autodeploy.sh
- seed-fresh.sh
- setup-ec2.sh
- UpdateOpsPendingWorkDto
- quality-checks.sh
- CustomerServiceHistoryService
- seed-settlement-test-data.ts
- SearchService
- TechnicianVerificationService
- shop.spec.ts
- inclusive-invoice.ts
- CreateServiceablePincodeDto
- EarningsService
- BookingsController
- part-orders.service.ts
- appliance-types.ts
- SubmitFeedbackDto
- FeedbackService
- .bulkUpload
- ShopPartHelpQueryDto
- SettlementsService
- GstController
- overrides
- seed-allowed-pincodes.ts
- technician-onboarding.controller.ts
- CreateCheckoutDto
- settlement.scheduler.ts
- EmailService
- BillEmailService
- SettlementStatus
- notifications.service.ts
- TokenService
- search.module.ts
- AzureEmailService
- bookings.controller.ts
- invoice-pdf.ts
- SettlementPaymentStatus
- .eligibilityOf
- RefreshToken

## God Nodes (most connected - your core abstractions)
1. `@nestjs/common` - 166 edges
2. `mongoose` - 144 edges
3. `@nestjs/mongoose` - 144 edges
4. `BookingsService` - 90 edges
5. `CurrentTechnician` - 62 edges
6. `BookingDocument` - 60 edges
7. `AdminController` - 58 edges
8. `Booking` - 58 edges
9. `Roles()` - 57 edges
10. `@nestjs/swagger` - 54 edges

## Surprising Connections (you probably didn't know these)
- `computeInvoiceTotals()` --calls--> `breakdownInvoice()`  [EXTRACTED]
  src/part-orders/part-orders.service.ts → src/gst/gst.engine.ts
- `AdminController` --references--> `Roles()`  [EXTRACTED]
  src/admin/admin.controller.ts → src/auth/decorators/roles.decorator.ts
- `toSlot()` --calls--> `assertValidSlot()`  [EXTRACTED]
  src/admin/admin.controller.ts → src/technician-engine/technician-schedule.ts
- `presentCompletionBooking()` --calls--> `omitTechnicianForbiddenBookingFields()`  [EXTRACTED]
  src/technician-platform/job-completion/job-completion.service.ts → src/bookings/booking-change-history.ts
- `UpdateOpsPendingWorkDto` --references--> `OPS_PENDING_REASONS`  [EXTRACTED]
  src/ops/dtos/update-ops-pending-work.dto.ts → src/bookings/schemas/booking.schema.ts

## Import Cycles
- None detected.

## Communities (216 total, 110 thin omitted)

### Community 0 - "AdminController"
Cohesion: 0.12
Nodes (4): AdminController, parseServiceDay(), toSlot(), JobPaymentAdminController

### Community 3 - "bookings.service.ts"
Cohesion: 0.08
Nodes (31): mongodb-memory-server, @nestjs/testing, AssignSlotInput, formatSequentialInvoiceNumber(), INVOICE_TEMPLATE_VERSION, invoiceFyCode(), SLOT_END_MINUTES, Booking (+23 more)

### Community 4 - "TechnicianDocument"
Cohesion: 0.06
Nodes (17): OnboardingAnalyticsService, OtpService, JOINING_FEE_AMOUNT, ONBOARDING_CALL_COST, PAYMENT_GATEWAY, AllowedPincode, AllowedPincodeDocument, OnboardingCall (+9 more)

### Community 6 - "spare-parts.service.ts"
Cohesion: 0.10
Nodes (21): BRANDS, buildAppliances(), buildParts(), CATEGORIES, seed(), TYPES, VERIFIED_GST_BY_CATEGORY, ApplianceType (+13 more)

### Community 7 - "ShopPartHelpController"
Cohesion: 0.05
Nodes (5): CreateShopPartHelpDto, ShopPartHelpContactDto, QuoteShopPartHelpDto, ShopPartHelpController, ShopPartHelpService

### Community 8 - "package.json"
Cohesion: 0.05
Nodes (58): author, description, devDependencies, dotenv@^17.4.2, eslint@^9.18.0, eslint-config-prettier@^10.0.1, @eslint/eslintrc@^3.2.0, jest@^30.0.0 (+50 more)

### Community 10 - "booking.schema.ts"
Cohesion: 0.07
Nodes (28): SparePart, SparePartDocument, SparePartSchema, resolveTechnicianId(), JobSheetSaveBody, PART_INVENTORY_TRANSACTION_TYPES, PartInventoryTransaction, PartInventoryTransactionDocument (+20 more)

### Community 11 - "TechniciansService"
Cohesion: 0.06
Nodes (5): liveJobQuery(), RejectApplicationDto, TechniciansController, build(), TechniciansService

### Community 12 - "appliance.dto.ts"
Cohesion: 0.22
Nodes (16): CatalogApplianceQueryDto, CreateApplianceDto, DESCRIPTION_SECTION_TYPES, DescriptionFeatureDto, DescriptionSectionDto, DescriptionSectionTypeDto, DimensionDto, FilterApplianceDto (+8 more)

### Community 13 - "BookingsService"
Cohesion: 0.08
Nodes (3): BookingsService, getServiceNow(), collectPartsFromVisits()

### Community 15 - "technician-schedule.ts"
Cohesion: 0.14
Nodes (27): TERMINAL_BOOKING_STATUSES, assertValidSlot(), cascade(), freeSlots(), holdingWindowsSorted(), holdsSlot(), isMovable(), isWithinWorkingHours() (+19 more)

### Community 16 - "UsersService"
Cohesion: 0.17
Nodes (6): bcrypt, @nestjs/jwt, AuthTokens, UserDocument, isDuplicateKey(), UsersService

### Community 17 - "leads.service.ts"
Cohesion: 0.06
Nodes (16): CreateLeadDto, LeadsController, LeadsModule, LeadsService, Lead, LeadDocument, LeadSchema, LeadStatus (+8 more)

### Community 19 - "technician-engine.ts"
Cohesion: 0.10
Nodes (36): assertAssignableTechnician(), assertAssignmentAccepted(), assertAvailabilityStatus(), assertBookingAssignable(), assertBookingStatusTransition(), assertCanAcceptAssignment(), assertCanClaimJob(), assertCanEditJobSheet() (+28 more)

### Community 20 - "TechnicianPartRequestsService"
Cohesion: 0.05
Nodes (11): CashReceiptDto, TechnicianPartRequestsController, CreateTechnicianPartRequestDto, TechnicianPartRequestListQueryDto, TechnicianPartRequestOperationDto, TechnicianPartRequestReasonDto, TechnicianPartRequestReturnDto, AdminPartRequestsController (+3 more)

### Community 21 - "TechnicianPlatformAdminController"
Cohesion: 0.07
Nodes (4): activeJobQuery(), TechnicianAdminService, TechnicianPlatformAdminController, TechnicianVerificationService

### Community 22 - "class-validator"
Cohesion: 0.11
Nodes (6): class-transformer@^0.5.1, class-validator@^0.15.1, class-transformer, class-validator, UpdateFeedbackFollowUpDto, FEEDBACK_FOLLOW_UP_STATUSES

### Community 23 - "@nestjs/swagger"
Cohesion: 0.26
Nodes (8): @nestjs/common, @nestjs/passport, @nestjs/swagger, Roles(), ROLES_KEY, RolesGuard, JWT_AUTH, CreateOfferDto

### Community 24 - "admin.controller.ts"
Cohesion: 0.11
Nodes (27): ActiveBodyDto, ArrivalDto, AssignTechnicianDto, AvailabilityDto, BookingIdDto, BookingSlotDto, BookingStatusDto, FixxerCodeDto (+19 more)

### Community 25 - "mongoose"
Cohesion: 0.10
Nodes (28): mongoose, @nestjs/mongoose, CustomerApplianceDocument, FEEDBACK_ELIGIBLE_STATUSES, FeedbackFollowUp, FeedbackFollowUpDocument, FeedbackFollowUpSchema, Feedback (+20 more)

### Community 26 - "CustomerAppliancesService"
Cohesion: 0.12
Nodes (3): AdminApplianceMappingsController, CustomerAppliancesController, CustomerAppliancesService

### Community 28 - "dependencies"
Cohesion: 0.05
Nodes (37): dependencies, axios@^1.16.1, @azure/communication-email@^1.1.0, bcrypt@^6.0.0, cloudinary@^2.10.0, csv-parser@^3.2.0, @elastic/elasticsearch@^9.3.4, google-auth-library@^11.1.0 (+29 more)

### Community 29 - "appliance.schema.ts"
Cohesion: 0.15
Nodes (12): DESCRIPTION_SECTION_TYPES, DescriptionFeature, DescriptionSection, DescriptionSectionType, DimensionSpec, Highlight, PerformanceSpecs, PhysicalSpecs (+4 more)

### Community 30 - "elasticsearch"
Cohesion: 0.07
Nodes (32): container_name, environment, healthcheck, image, logging, ports, profiles, restart (+24 more)

### Community 31 - "TechnicianOnboardingController"
Cohesion: 0.11
Nodes (3): OnboardingProgressHelper, TechnicianOnboardingController, TechnicianOnboardingService

### Community 32 - "email.service.ts"
Cohesion: 0.19
Nodes (14): RFC-2047, buildMimeMessage(), EmailAttachment, EmailMessage, encodeAddress(), encodeHeader(), Provider, safeFilename() (+6 more)

### Community 33 - "PartOrdersService"
Cohesion: 0.18
Nodes (5): ApplianceDocument, isShopOrderCancellable(), PartOrdersService, PartOrder, PartOrderDocument

### Community 36 - "booking.schema.ts"
Cohesion: 0.13
Nodes (13): AdditionalChargeSchema, AddressDataSchema, BOOKING_CHANGE_ACTOR_ROLES, BookingChangeHistoryEntrySchema, GpsLocationSchema, InvoiceDataSchema, InvoiceLineSnapshotSchema, JobCompletionDataSchema (+5 more)

### Community 37 - "GstBreakdownDto"
Cohesion: 0.23
Nodes (3): GstBreakdownDto, GstExtractDto, GstLineDto

### Community 39 - "erp-scope.spec.ts"
Cohesion: 0.06
Nodes (9): @nestjs/core, BRANCH_SCOPE_KEY, branchFilter(), BranchScopedRequest, BranchScopeGuard, CasePromiseController, CasePromiseService, ErpController (+1 more)

### Community 40 - "build-shop-api-docx.py"
Cohesion: 0.16
Nodes (18): add_bottom_border(), add_code_block(), add_footer(), add_html_table(), add_method_heading(), add_rich_paragraph(), walk(), configure_styles() (+10 more)

### Community 41 - "scripts"
Cohesion: 0.06
Nodes (31): scripts, ac:merge, ac:pipeline, ac:scrape, ac:seed, ac:upload, ac:verify, build (+23 more)

### Community 43 - "app.module.ts"
Cohesion: 0.05
Nodes (36): AdminModule, AuthModule, EmailOtpSession, EmailOtpSessionSchema, BookingsModule, BookingSchema, CasePromiseModule, CasePromise (+28 more)

### Community 44 - "elasticsearch"
Cohesion: 0.09
Nodes (25): container_name, driver, environment, healthcheck, image, ports, volumes, interval (+17 more)

### Community 45 - "compilerOptions"
Cohesion: 0.08
Nodes (24): exclude, extends, compilerOptions, allowSyntheticDefaultImports, baseUrl, declaration, emitDecoratorMetadata, esModuleInterop (+16 more)

### Community 47 - "checkout.service.ts"
Cohesion: 0.24
Nodes (14): InstallationOption, applianceToShopCard(), applyDiscount(), DELIVERY_CHARGE_RUPEES, discountPercent(), formatBrand(), INSTALLATION_CHARGES, money() (+6 more)

### Community 48 - "upload-to-cloudinary.ts"
Cohesion: 0.10
Nodes (33): isImageFile(), listImageFiles(), ENV_PATH, IMAGES_ROOT, MANIFEST_JSON, PIPELINE_ROOT, SEED_JSON, skuImageDir() (+25 more)

### Community 49 - "seed-appliances.ts"
Cohesion: 0.15
Nodes (22): applyPricing(), buildDescriptionSections(), buildHighlights(), buildProduct(), buildTechnicalDescription(), calcPrice(), coolingBtu(), DATA_JSON (+14 more)

### Community 50 - "fixxer-release.sh"
Cohesion: 0.22
Nodes (21): build_release(), current_release(), data_services(), deploy_app(), die(), HEALTH, health_check(), list_app() (+13 more)

### Community 51 - "verify-images.ts"
Cohesion: 0.12
Nodes (21): fileSha256(), ImageDimensions, ImageValidationOptions, ImageValidationResult, readDimensionsFromBuffer(), readImageDimensions(), validateImageFile(), buildVerifyReport() (+13 more)

### Community 53 - "checkout.service.ts"
Cohesion: 0.16
Nodes (8): InstallationService, ShopWishlist, ShopWishlistDocument, ShopWishlistItem, ShopWishlistItemSchema, ShopWishlistSchema, ShopProductType, WishlistService

### Community 55 - "technician-jobs.controller.ts"
Cohesion: 0.19
Nodes (5): CurrentUser, RequireActiveTechnician(), REQUIRE_ACTIVE_KEY, TechnicianGuard, EarningsController

### Community 56 - "cart.schema.ts"
Cohesion: 0.33
Nodes (6): ShopCart, ShopCartCoupon, ShopCartCouponSchema, ShopCartItem, ShopCartItemSchema, ShopCartSchema

### Community 57 - "PerformanceSummaryController"
Cohesion: 0.07
Nodes (11): @nestjs/schedule@^6.1.3, @nestjs/schedule, PerformanceSummaryController, PerformanceSummaryQueryDto, PerformanceSummaryScheduler, businessDateFromInstant(), isDuplicateKeyError(), parseBusinessDate() (+3 more)

### Community 59 - "scripts/seed-appliances.js"
Cohesion: 0.20
Nodes (15): buildDescription(), envPath, fs, buildHighlights(), buildProduct(), calcPrice(), main(), parseTon() (+7 more)

### Community 60 - "seed-5000-parts.js"
Cohesion: 0.14
Nodes (19): APPLIANCE_TYPES, BRANDS, COMMON_PART_CATEGORIES, generateDescription(), generateName(), generatePartNumber(), generatePrice(), generateSKU() (+11 more)

### Community 61 - "customer-booking.helpers.ts"
Cohesion: 0.18
Nodes (13): AWAITING_ASSIGNMENT, buildCustomerPricingSummary(), CUSTOMER_STATUS_STEPS, CustomerPricingSummary, CustomerStatusTone, CustomerStatusView, getCustomerStatusView(), pickUpcomingVisitSchedule() (+5 more)

### Community 62 - "create-part-order.dto.ts"
Cohesion: 0.14
Nodes (4): ApplianceOrderItemDto, ContactDataDto, CreatePartOrderDto, OrderItemDto

### Community 65 - "steps"
Cohesion: 0.09
Nodes (22): name, runs-on, steps, timeout-minutes, concurrency, cancel-in-progress, group, jobs (+14 more)

### Community 66 - "settlements.service.ts"
Cohesion: 0.13
Nodes (18): EarningDocument, SettlementItem, SettlementItemClaimStatus, CLAIMED, FINALIZED, RELEASED, SettlementItemDocument, SettlementItemSchema (+10 more)

### Community 67 - "shop.module.ts"
Cohesion: 0.08
Nodes (10): AppliancesModule, OffersModule, SHOP_SETTINGS_KEY, ShopSettings, ShopSettingsDocument, ShopSettingsSchema, ShopController, ShopMaintenanceGuard (+2 more)

### Community 68 - "scrape-product-images.ts"
Cohesion: 0.17
Nodes (19): downloadImage(), extFromUrl(), IMAGE_EXT, normalizeImageUrl(), sleep(), filterAndRankImageUrls(), imageContentKey(), isProductImageUrl() (+11 more)

### Community 69 - "WishlistController"
Cohesion: 0.08
Nodes (6): AddWishlistItemDto, SoftWishlistSnapshotDto, SyncWishlistDto, WishlistItemIdParams, WishlistItemRefDto, WishlistController

### Community 70 - "booking.schema.ts"
Cohesion: 0.09
Nodes (15): OPS_PENDING_REASONS, OpsQueueScheduler, formatAge(), NEXT_ACTION, OpsOverdueRow, OpsPendingReason, OpsQueueService, REASON_PRIORITY (+7 more)

### Community 73 - "dotenv"
Cohesion: 0.09
Nodes (14): serviceablePincodes, dotenv, main(), MappingEntry, parseArgs(), PlanRow, validateEntry(), NON_OCCUPYING (+6 more)

### Community 74 - "seed-spare-parts-v2.js"
Cohesion: 0.12
Nodes (17): ApplianceType, applianceTypes, ApplianceTypeSchema, Brand, brands, BrandSchema, CategoryTree, CategoryTreeSchema (+9 more)

### Community 75 - "gst.service.ts"
Cohesion: 0.25
Nodes (14): applyExclusiveTax(), breakdownInvoice(), breakdownLine(), extractInclusiveTax(), roundMoney(), splitTaxComponents(), FIXXER_AC_SERVICE_SAC, FIXXER_SERVICE_GST_PERCENT (+6 more)

### Community 76 - "money.service.ts"
Cohesion: 0.12
Nodes (17): AdditionalCharge, AddressData, BookingChangeHistoryEntry, GpsLocation, InvoiceData, InvoiceLineSnapshot, JobCompletionData, JobDetails (+9 more)

### Community 78 - "seed-spare-parts.js"
Cohesion: 0.12
Nodes (15): ApplianceType, applianceTypes, ApplianceTypeSchema, Brand, BrandSchema, brandsData, CategoryTree, CategoryTreeSchema (+7 more)

### Community 79 - "bill-email.service.ts"
Cohesion: 0.36
Nodes (14): appBase(), BookingMailInput, buildAssignmentEmail(), buildBillEmail(), buildConfirmationEmail(), buildEmailPreviewPage(), ConfirmationMailInput, facts() (+6 more)

### Community 80 - "paths.ts"
Cohesion: 0.26
Nodes (16): getArg(), getArgNumber(), parseArgs(), filterBySku(), loadStockUpload(), parseCapacityTon(), parseModelCode(), parseSeries() (+8 more)

### Community 81 - "settlement.ts"
Cohesion: 0.16
Nodes (21): adapt(), rootParentId(), usagesForBooking(), idStr(), isOidHex(), isPaidBooking(), isWarrantyClaim(), originalCoveredAt() (+13 more)

### Community 84 - "TechnicianEngineService"
Cohesion: 0.07
Nodes (14): omitTechnicianForbiddenBookingFields(), stripFixxerCodeSecrets(), revMatch(), TechnicianEngineService, technicianIdQuery(), categoriesForServiceSlug(), SERVICE_SLUG_TO_CATEGORIES, technicianOffersCategories() (+6 more)

### Community 85 - "seed.js"
Cohesion: 0.17
Nodes (14): exceljs@^4.4.0, exceljs, cleanAndTransformRow(), COLUMN_MAP, defaultFilePath, excelCellValue(), ExcelJS, fs (+6 more)

### Community 86 - "ref_mongodb"
Cohesion: 0.12
Nodes (11): client, main(), { MongoClient }, windowForBusinessDate(), client, main(), { MongoClient }, windowForBusinessDate() (+3 more)

### Community 88 - "CartService"
Cohesion: 0.24
Nodes (3): cartLineId(), CartService, ShopCartDocument

### Community 89 - "auth.controller.ts"
Cohesion: 0.28
Nodes (8): AuthTokenResponseDto, GoogleLoginDto, LoginDto, QuickLoginDto, RegisterDto, SendEmailOtpDto, VerifyEmailOtpDto, QuickLoginRateLimitGuard

### Community 90 - "seed-performance-test-data.ts"
Cohesion: 0.14
Nodes (17): BookingDoc, EarningDoc, EXPECTED_REPORT, ExpectedMetrics, FeedbackDoc, generateDayData(), main(), randEl() (+9 more)

### Community 92 - "ServicesService"
Cohesion: 0.14
Nodes (3): CreateServiceDto, ServiceSubCategoryDto, ServicesController

### Community 93 - "AddCartItemDto"
Cohesion: 0.27
Nodes (3): AddCartItemDto, ApplyCouponDto, UpdateCartItemDto

### Community 96 - "case-promise.dto.ts"
Cohesion: 0.30
Nodes (8): CasePromiseQueryDto, CreateCasePromiseDto, UpdateCasePromiseDto, CASE_PROMISE_STATUSES, CASE_PROMISE_TYPES, CasePromiseDocument, CasePromiseStatus, CasePromiseType

### Community 97 - "job-sheet-defaults.ts"
Cohesion: 0.27
Nodes (9): addMonths(), blank(), buildJobSheetDefaults(), formatDate(), isGeneratedWarrantyDesc(), JobSheetPart, partLabel(), partsFromVisits() (+1 more)

### Community 98 - "fixxer-code.ts"
Cohesion: 0.33
Nodes (8): sealCode(), decryptFixxerCode(), encryptionKey(), FixxerCodeFields, fixxerCodeKey(), fixxerCodesMatch(), issueFixxerCode(), SECRET_FIELDS

### Community 99 - "technicians.service.ts"
Cohesion: 0.22
Nodes (4): LIVE_JOB_STATUSES, VerificationDocument, VerificationDocumentDocument, EMPLOYMENT_TYPES

### Community 100 - "UpdateOrderBillDto"
Cohesion: 0.24
Nodes (3): BillLineItemDto, InvoiceSoldByDto, UpdateOrderBillDto

### Community 101 - "OffersService"
Cohesion: 0.06
Nodes (12): AdminOffersController, OffersController, OfferInput, OffersService, Offer, OFFER_AUDIENCES, OFFER_THEMES, OfferAudience (+4 more)

### Community 102 - "jest"
Cohesion: 0.22
Nodes (9): jest, collectCoverageFrom, coverageDirectory, moduleFileExtensions, rootDir, testEnvironment, testRegex, transform (+1 more)

### Community 103 - "booking-change-history.ts"
Cohesion: 0.24
Nodes (7): BOOKING_AUDIT_FIELDS, BookingAuditActorRole, BookingAuditField, BookingChangeEventInput, buildChangeEvent(), normalizeAuditValue(), TECHNICIAN_OMIT_BOOKING_FIELDS

### Community 105 - ".update"
Cohesion: 0.13
Nodes (3): CreateSparePartDto, SparePartsQueryDto, SparePartsController

### Community 106 - "fix-spare-part-unit-prices.js"
Cohesion: 0.27
Nodes (8): BRAND_LABEL, brandLabel(), CATEGORY_PART_NAMES, mongoose, pick(), run(), UNIT_PRICE_RUPEES, unitPaise()

### Community 107 - ".assignTechnician"
Cohesion: 0.15
Nodes (9): BookingAuditContext, isTechOccupyingStatus(), assertNotInPast(), describeSlotClash(), formatServiceTime(), isFixxerStaff(), SlotCheck, slotCheckHasClash() (+1 more)

### Community 108 - "eslint.config.mjs"
Cohesion: 0.22
Nodes (8): @eslint/js@^9.18.0, eslint-plugin-prettier@^5.2.2, globals@^17.0.0, typescript-eslint@^8.20.0, @eslint/js, eslint-plugin-prettier, globals, typescript-eslint

### Community 109 - "main.ts"
Cohesion: 0.21
Nodes (6): AppModule, JwtStrategy, assertFixxerCodeConfigured(), jwtSecret(), setupSwagger(), bootstrap()

### Community 112 - "part-order.schema.ts"
Cohesion: 0.26
Nodes (10): ApplianceOrderItem, ApplianceOrderItemSchema, BillLineItem, BillLineItemSchema, InvoiceSoldBy, InvoiceSoldBySchema, OrderInvoiceData, OrderInvoiceDataSchema (+2 more)

### Community 113 - "RecordSettlementPaymentDto"
Cohesion: 0.16
Nodes (10): SettlementReconciliationStatus, DISPUTED, MATCHED, PENDING, AddSettlementAdjustmentDto, MarkSettlementPayableDto, PrepareSettlementsDto, ReconcileSettlementDto (+2 more)

### Community 115 - "nest-cli.json"
Cohesion: 0.29
Nodes (6): collection, compilerOptions, deleteOutDir, plugins, $schema, sourceRoot

### Community 117 - "seed-services.js"
Cohesion: 0.29
Nodes (5): mongoose, Service, SERVICES_DATA, ServiceSchema, SubCategorySchema

### Community 118 - "seed-appliances.js"
Cohesion: 0.33
Nodes (4): Appliance, applianceSchema, godrejACs, mongoose

### Community 121 - "TechnicianScheduleService"
Cohesion: 0.14
Nodes (4): BookingSlotShiftScheduler, fitsBooking(), TechnicianScheduleService, SlotWindow

### Community 122 - "seed-admin.js"
Cohesion: 0.40
Nodes (3): bcrypt, mongoose, UserSchema

### Community 139 - "quality-checks.sh"
Cohesion: 0.53
Nodes (8): changed(), check_commits(), check_format(), check_secrets(), check_tests_hint(), fail(), quality-checks.sh script, warn()

### Community 143 - "seed-settlement-test-data.ts"
Cohesion: 0.36
Nodes (9): EarningDoc, main(), parseBusinessDate(), randEl(), randInt(), runCleanup(), runSeed(), TechDoc (+1 more)

### Community 157 - "shop.spec.ts"
Cohesion: 0.16
Nodes (8): Appliance, ApplianceSchema, PartOrderSchema, ServiceablePincodeDocument, ServiceablePincodeSchema, ShopPartHelpRequest, ShopPartHelpRequestDocument, ShopPartHelpRequestSchema

### Community 158 - "inclusive-invoice.ts"
Cohesion: 0.19
Nodes (11): allocateGrossDiscount(), findStateInAddressText(), FIXXER_SUPPLIER_STATE, GstCaller, inclusiveInvoiceBreakdown(), InclusiveInvoiceLineInput, INDIAN_STATES, InvoiceClassificationType (+3 more)

### Community 162 - "part-orders.service.ts"
Cohesion: 0.23
Nodes (9): plainText(), sanitizeContact(), GstPriceMode, GstSupplyType, computeInvoiceTotals(), CreatePartOrderOptions, CUSTOMER_CANCELLABLE, isShopInvoicePosted() (+1 more)

### Community 163 - "appliance-types.ts"
Cohesion: 0.38
Nodes (5): APPLIANCE_CATEGORIES, APPLIANCE_TYPE_ALIASES, ApplianceCategory, assertApplianceCategory(), resolveApplianceCategory()

### Community 172 - "overrides"
Cohesion: 0.50
Nodes (4): overrides, mongodb, multer, proxy-addr

### Community 176 - "technician-onboarding.controller.ts"
Cohesion: 0.15
Nodes (8): paymentWebhookSecret(), webhookSecretMatches(), JobCompletionBodyDto, MapSerialDto, OnboardingCallDto, OnboardingEventDto, ReturnInventoryPartDto, UploadVerificationDocumentDto

### Community 177 - "CreateCheckoutDto"
Cohesion: 0.29
Nodes (3): CheckoutQuoteDto, CreateCheckoutDto, InstallationOptionsQueryDto

### Community 178 - "settlement.scheduler.ts"
Cohesion: 0.21
Nodes (5): SettlementScheduler, businessDate(), parseBusinessDate(), previousBusinessDate(), windowForBusinessDate()

### Community 181 - "SettlementStatus"
Cohesion: 0.20
Nodes (10): SettlementStatus, APPROVED, CANCELLED, PAID, PAYABLE, PREPARATION_FAILED, PREPARED, PREPARING (+2 more)

### Community 182 - "notifications.service.ts"
Cohesion: 0.28
Nodes (3): Notification, NotificationDocument, NotificationSchema

### Community 186 - "search.module.ts"
Cohesion: 0.33
Nodes (4): @nestjs/elasticsearch@^11.1.0, @nestjs/elasticsearch, SearchModule, PARTS_INDEX

### Community 200 - "bookings.controller.ts"
Cohesion: 0.43
Nodes (3): BookingAddressDto, BookingProductDetailsDto, CreateBookingDto

### Community 201 - "invoice-pdf.ts"
Cohesion: 0.60
Nodes (4): buildInvoicePdf(), inr(), InvoicePdfInput, partWarrantyNote()

### Community 202 - "SettlementPaymentStatus"
Cohesion: 0.40
Nodes (5): SettlementPaymentStatus, FAILED, NOT_INITIATED, PENDING, SUCCESS

## Knowledge Gaps
- **34 isolated node(s):** `FIXXER_LOCKED`, `CONTACTED`, `CONVERTED`, `IN_PROGRESS`, `NEW` (+29 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1098 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **110 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@nestjs/common` connect `@nestjs/swagger` to `bookings.service.ts`, `TechnicianDocument`, `spare-parts.service.ts`, `package.json`, `booking.schema.ts`, `technician-schedule.ts`, `UsersService`, `leads.service.ts`, `technician-engine.ts`, `TechnicianPlatformAdminController`, `admin.controller.ts`, `mongoose`, `dependencies`, `shop.spec.ts`, `email.service.ts`, `part-orders.service.ts`, `appliance-types.ts`, `GstBreakdownDto`, `erp-scope.spec.ts`, `app.module.ts`, `checkout.service.ts`, `technician-onboarding.controller.ts`, `settlement.scheduler.ts`, `checkout.service.ts`, `notifications.service.ts`, `technician-jobs.controller.ts`, `PerformanceSummaryController`, `search.module.ts`, `settlements.service.ts`, `shop.module.ts`, `booking.schema.ts`, `bookings.controller.ts`, `money.service.ts`, `bill-email.service.ts`, `app.controller.ts`, `TechnicianEngineService`, `auth.controller.ts`, `admin.service.ts`, `case-promise.dto.ts`, `technicians.service.ts`, `OffersService`, `main.ts`, `TechnicianScheduleService`, `assertValidCalendarDate`?**
  _High betweenness centrality (0.173) - this node is a cross-community bridge._
- **What connects `FIXXER_LOCKED`, `CONTACTED`, `CONVERTED` to the rest of the system?**
  _34 weakly-connected nodes found - possible missing edges._
- **Should `AdminController` be split into smaller, more focused modules?**
  _Cohesion score 0.1226890756302521 - nodes in this community are weakly interconnected._
- **Why does `mongoose` connect `mongoose` to `bookings.service.ts`, `TechnicianDocument`, `spare-parts.service.ts`, `package.json`, `booking.schema.ts`, `TechniciansService`, `technician-schedule.ts`, `UsersService`, `leads.service.ts`, `TechnicianPlatformAdminController`, `dependencies`, `appliance.schema.ts`, `shop.spec.ts`, `part-orders.service.ts`, `appliance-types.ts`, `booking.schema.ts`, `erp-scope.spec.ts`, `app.module.ts`, `seed-allowed-pincodes.ts`, `checkout.service.ts`, `seed-appliances.ts`, `checkout.service.ts`, `notifications.service.ts`, `cart.schema.ts`, `seed-5000-parts.js`, `settlements.service.ts`, `shop.module.ts`, `booking.schema.ts`, `dotenv`, `seed-spare-parts-v2.js`, `money.service.ts`, `seed-spare-parts.js`, `bill-email.service.ts`, `settlement.ts`, `TechnicianEngineService`, `seed.js`, `case-promise.dto.ts`, `technicians.service.ts`, `OffersService`, `booking-change-history.ts`, `fix-spare-part-unit-prices.js`, `part-order.schema.ts`, `seed-services.js`, `seed-appliances.js`, `seed-admin.js`?**
  _High betweenness centrality (0.138) - this node is a cross-community bridge._
- **Should `bookings.service.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07903780068728522 - nodes in this community are weakly interconnected._
- **Why does `@nestjs/mongoose` connect `mongoose` to `bookings.service.ts`, `TechnicianDocument`, `spare-parts.service.ts`, `package.json`, `booking.schema.ts`, `technician-schedule.ts`, `UsersService`, `leads.service.ts`, `TechnicianPlatformAdminController`, `dependencies`, `appliance.schema.ts`, `shop.spec.ts`, `part-orders.service.ts`, `appliance-types.ts`, `booking.schema.ts`, `erp-scope.spec.ts`, `app.module.ts`, `checkout.service.ts`, `checkout.service.ts`, `notifications.service.ts`, `cart.schema.ts`, `settlements.service.ts`, `shop.module.ts`, `booking.schema.ts`, `money.service.ts`, `bill-email.service.ts`, `TechnicianEngineService`, `case-promise.dto.ts`, `technicians.service.ts`, `OffersService`, `part-order.schema.ts`?**
  _High betweenness centrality (0.072) - this node is a cross-community bridge._
- **Should `TechnicianDocument` be split into smaller, more focused modules?**
  _Cohesion score 0.05803921568627451 - nodes in this community are weakly interconnected._